import { Card } from 'antd';
const { Meta } = Card;
function Item({
     image="https://th.bing.com/th/id/OIP.jN370sw3PN_HS6B0AK6uawHaHa?w=161&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7
     ",
     
     name="No product name",
     price=1000,
     }) {
  return (
      <Card
    hoverable
    style={{ width: 240 }}
    cover={<img alt="example" src="{image}" />}
  >
    <Meta title="Europe Street beat" description="www.instagram.com" />
  </Card>
);
    
}
export default Item;
