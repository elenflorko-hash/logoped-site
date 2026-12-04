import json,re
s=open(r'E:\Project\мой сайт 2\js\attn-sounds.js',encoding='utf-8').read()
d=json.loads(s.split('=',1)[1].strip().rstrip(';'))
print(len(d),'entries')
[print(i['f'],i['t'],i['e']) for i in d if i['e']=='❓']
