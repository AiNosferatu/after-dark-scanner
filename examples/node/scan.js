const ca = process.argv[2] || 'So11111111111111111111111111111111111111112';
(async ()=>{
  const res = await fetch('http://localhost:8080/scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ca})});
  console.log(await res.json());
})();
