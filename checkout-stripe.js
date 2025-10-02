export default async function handler(req, res){
  res.status(501).json({error:'Stripe integration not implemented in this demo'});
}