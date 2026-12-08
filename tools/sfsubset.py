#!/usr/bin/env python3
"""Cut a SoundFont (.sf2 or .sf3) down to some presets: keeps those presets, their instruments and samples.
For .sf3 the Ogg samples are copied byte for byte (start/end are byte offsets; loops stay relative)."""
import struct, sys

src, dst = sys.argv[1], sys.argv[2]
KEEP = {(0, p) for p in range(24, 40)} | {(128, 0)}   # GM guitars 24-31, basses 32-39, standard drum kit

data = open(src, 'rb').read()

def chunks(buf, off, end):
    while off < end:
        cid, size = buf[off:off+4], struct.unpack('<I', buf[off+4:off+8])[0]
        yield cid, off + 8, size
        off += 8 + size + (size & 1)

assert data[:4] == b'RIFF' and data[8:12] == b'sfbk'
lists = {}
for cid, o, sz in chunks(data, 12, len(data)):
    assert cid == b'LIST'
    lists[data[o:o+4]] = (o + 4, o + sz)

info = data[lists[b'INFO'][0]-12:lists[b'INFO'][1]]   # whole INFO LIST chunk as is
sd = {c: data[o:o+s] for c, o, s in chunks(data, *lists[b'sdta'])}
pd = {c: data[o:o+s] for c, o, s in chunks(data, *lists[b'pdta'])}
smpl = sd[b'smpl']
assert b'sm24' not in sd

def recs(name, fmt):
    sz = struct.calcsize(fmt); b = pd[name]
    return [list(struct.unpack(fmt, b[i:i+sz])) for i in range(0, len(b), sz)]

PH, BAG, MOD, GEN, IN, SH = '<20sHHHIII', '<HH', '<HHhHH', '<HH', '<20sH', '<20sIIIIIBbHH'
phdr, pbag, pmod, pgen = recs(b'phdr', PH), recs(b'pbag', BAG), recs(b'pmod', MOD), recs(b'pgen', GEN)
inst, ibag, imod, igen = recs(b'inst', IN), recs(b'ibag', BAG), recs(b'imod', MOD), recs(b'igen', GEN)
shdr = recs(b'shdr', SH)

def zone_lists(hdrs, bagidx, bags, mods, gens):
    """For header i: list of zones, each (gens list, mods list)."""
    out = []
    for i in range(len(hdrs) - 1):
        zs = []
        for b in range(hdrs[i][bagidx], hdrs[i+1][bagidx]):
            g0, m0 = bags[b]; g1, m1 = bags[b+1]
            zs.append(([list(x) for x in gens[g0:g1]], [list(x) for x in mods[m0:m1]]))
        out.append(zs)
    return out

pz = zone_lists(phdr, 3, pbag, pmod, pgen)
iz = zone_lists(inst, 1, ibag, imod, igen)

keep_p = [i for i in range(len(phdr) - 1) if (phdr[i][2], phdr[i][1]) in KEEP]
# first preset is what a channel plays before any program change: put a clean electric guitar first
keep_p.sort(key=lambda i: (phdr[i][2], phdr[i][1] != 27, phdr[i][1]))

used_i = sorted({g[1] for i in keep_p for zg, _ in pz[i] for g in zg if g[0] == 41})
used_s = set(g[1] for i in used_i for zg, _ in iz[i] for g in zg if g[0] == 53)
# stereo partners
changed = True
while changed:
    changed = False
    for s in list(used_s):
        t = shdr[s][9]
        if t & 0x8000 == 0 and (t & 0x7) in (2, 4) and shdr[s][8] not in used_s:
            used_s.add(shdr[s][8]); changed = True
used_s = sorted(used_s)
imap = {o: n for n, o in enumerate(used_i)}
smap = {o: n for n, o in enumerate(used_s)}

# samples
new_smpl = bytearray(); new_sh = []
sf3 = any(s[9] & 0x30 for s in shdr[:-1])
for o in used_s:
    s = list(shdr[o])
    if s[9] & 0x30:                      # Ogg: bytes [start, end)
        a, b = s[1], s[2]
        start = len(new_smpl); new_smpl += smpl[a:b]
        s[1], s[2] = start, len(new_smpl)
    else:                                # PCM (16-bit, offsets in samples): copy with 46 zero samples after
        a, b = s[1], s[2]
        start = len(new_smpl) // 2; new_smpl += smpl[a*2:b*2] + b'\0' * 92
        d = start - a
        s[1], s[2], s[3], s[4] = start, b + d, s[3] + d, s[4] + d
    if s[9] & 0x7 in (2, 4) and s[9] & 0x8000 == 0:
        s[8] = smap.get(s[8], 0)
    new_sh.append(s)
new_sh.append([b'EOS'] + [0] * 9)
if len(new_smpl) & 1: new_smpl += b'\0'

def rebuild(hdr_rows, zones, bagidx, remap_gen, remap):
    hdrs, bags, mods, gens = [], [], [], []
    for row, zs in zip(hdr_rows, zones):
        row = list(row); row[bagidx] = len(bags); hdrs.append(row)
        for zg, zm in zs:
            bags.append([len(gens), len(mods)])
            for g in zg:
                if g[0] == remap_gen: g = [g[0], remap[g[1]]]
                gens.append(g)
            mods.extend(zm)
    bags.append([len(gens), len(mods)])
    gens.append([0, 0]); mods.append([0, 0, 0, 0, 0])
    return hdrs, bags, mods, gens

ph, pb, pm, pg = rebuild([phdr[i] for i in keep_p], [pz[i] for i in keep_p], 3, 41, imap)
ph.append([b'EOP', 0, 0, len(pb) - 1, 0, 0, 0])
ih, ib, im, ig = rebuild([inst[i] for i in used_i], [iz[i] for i in used_i], 1, 53, smap)
ih.append([b'EOI', len(ib) - 1])

def pack(fmt, rows): return b''.join(struct.pack(fmt, *r) for r in rows)
def chunk(cid, body): return cid + struct.pack('<I', len(body)) + body + (b'\0' if len(body) & 1 else b'')
def lst(kind, body): return chunk(b'LIST', kind + body)

pdta = b''.join([chunk(b'phdr', pack(PH, ph)), chunk(b'pbag', pack(BAG, pb)), chunk(b'pmod', pack(MOD, pm)),
                 chunk(b'pgen', pack(GEN, pg)), chunk(b'inst', pack(IN, ih)), chunk(b'ibag', pack(BAG, ib)),
                 chunk(b'imod', pack(MOD, im)), chunk(b'igen', pack(GEN, ig)), chunk(b'shdr', pack(SH, new_sh))])
body = b'sfbk' + info + lst(b'sdta', chunk(b'smpl', bytes(new_smpl))) + lst(b'pdta', pdta)
open(dst, 'wb').write(b'RIFF' + struct.pack('<I', len(body)) + body)
print('presets', [(ph[i][2], ph[i][1], ph[i][0].split(b'\0')[0].decode('latin1')) for i in range(len(ph) - 1)])
print('instruments', len(used_i), 'samples', len(used_s), 'sf3' if sf3 else 'sf2', 'bytes', len(body) + 8)
