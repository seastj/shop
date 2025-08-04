import { useEffect, useState } from "react";
import { getShops } from "../../apis/shopApi";
import styled from "@emotion/styled";

const ShopItemWrap = styled.div`
  width: 700px;
  padding: 50px 0px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px 24px;
`;
const ItemInfo = styled.div`
  display: flex;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 8px 0px;
  border-radius: 12px;
  padding: 12px;
  gap: 24px;
  align-items: center;
  & img {
    width: 74px;
    height: 74px;
    border: 1px solid rgb(221, 221, 221);
    border-radius: 12px;
  }
`;
const Info = styled.div`
  text-align: center;
  gap: 15px;
`;
const ItemTitle = styled.p`
  font-size: 18px;
  font-weight: 600;
  color: rgb(34, 34, 34);
`;
const ItemPrice = styled.p`
  font-weight: 500;
  color: rgb(233, 30, 99);
`;
const ItemText = styled.p`
  font-size: 15px;
  color: rgb(85, 85, 85);
`;

function ShopItem() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const shopList = async () => {
      const data = await getShops();
      setData(data);
    };
    shopList();
  }, []);

  return (
    <ShopItemWrap>
      {data.map(item => (
        <ItemInfo key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <Info>
            <ItemTitle>{item.title}</ItemTitle>
            <ItemPrice>{item.price}</ItemPrice>
            <ItemText>{item.description}</ItemText>
          </Info>
        </ItemInfo>
      ))}
    </ShopItemWrap>
  );
}

export default ShopItem;
