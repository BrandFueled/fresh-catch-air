#!/bin/sh
# Builds ../index.html and ../version.json from the parts in this folder. Needs node and python3.
set -e; cd "$(dirname "$0")"
for f in *.js; do node --check $f; done
cat a.js x2.js solid.js b.js p.js c.js sea.js d.js e.js g.js audio.js ev.js q.js cloud.js cam.js wild.js stops.js coast.js live.js f.js words.js extra.js fleet.js duty.js rescue.js ocean.js danger.js sealand.js vcat.js voice.js errand.js donny.js buddy.js stj.js hoist.js toys.js fun.js hero.js steph.js europe.js boat.js lime.js runs.js runs2.js bail.js jump.js ski.js shop.js dock.js banter.js critters.js atl.js eu2.js u.js > /tmp/fca-all.js; node --check /tmp/fca-all.js
python3 -I - "$PWD" <<'PY' || exit 1
import re,sys,os,collections
d=sys.argv[1];t=open(os.path.join(d,'build.sh')).read();seen=collections.defaultdict(list)
for f in dict.fromkeys(re.findall(r'\b\w+\.js\b',t)):
    p=os.path.join(d,f)
    if os.path.exists(p):
        for m in re.finditer(r'^(?:async )?(?:function|const|let) +(\w+)',open(p).read(),re.M):seen[m.group(1)].append(f)
bad={k:v for k,v in seen.items() if len(v)>1}
if bad:print('same name defined twice:',bad);sys.exit(1)
PY
V=$(date -u +%Y.%m.%d.%H%M)
{ cat head.html a.js x2.js solid.js b.js p.js c.js sea.js d.js e.js g.js audio.js ev.js q.js cloud.js cam.js wild.js stops.js coast.js live.js f.js words.js extra.js fleet.js duty.js rescue.js ocean.js danger.js sealand.js vcat.js voice.js errand.js donny.js buddy.js stj.js hoist.js toys.js fun.js hero.js steph.js europe.js boat.js lime.js runs.js runs2.js bail.js jump.js ski.js shop.js dock.js banter.js critters.js atl.js eu2.js u.js; printf '</script></body></html>\n'; } | V=$V python3 -c "
import os,sys,json
v=os.environ['V'];s=sys.stdin.read().replace('__BUILD__',v,1);a='<title>';assert a in s
s=s.replace(a,'<meta name=\"robots\" content=\"noindex\"><link rel=\"manifest\" href=\"manifest.webmanifest\"><link rel=\"apple-touch-icon\" href=\"icon-180.png\"><link rel=\"icon\" href=\"icon-192.png\">\n'+a,1)
open('../index.html','w').write(s);json.dump({'v':v},open('../version.json','w'))"
echo built $V
