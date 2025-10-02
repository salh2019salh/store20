export default function handler(req, res){
  const products = [
    {id:1, title:'قميص تجريبي', description:'قميص مريح مقاس M', price:19.99},
    {id:2, title:'بنطال تجريبي', description:'بنطال عملي', price:29.99},
    {id:3, title:'قبعة تجريبية', description:'قبعة صيفية', price:9.99}
  ];
  res.status(200).json(products);
}