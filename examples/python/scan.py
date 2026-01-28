import json, sys, urllib.request
ca = sys.argv[1] if len(sys.argv)>1 else 'So11111111111111111111111111111111111111112'
req = urllib.request.Request('http://localhost:8080/scan', data=json.dumps({'ca':ca}).encode('utf-8'), headers={'Content-Type':'application/json'}, method='POST')
print(urllib.request.urlopen(req).read().decode('utf-8'))
