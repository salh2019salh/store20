export default function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end();
  res.status(200).json({ok:true, message:'دفع تجريبي ناجح', orderId: Math.floor(Math.random()*100000)});
}