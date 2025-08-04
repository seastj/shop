import styled from "@emotion/styled";

const HeaderWrap = styled.header`
  text-align: center;
  padding: 20px 0px;
  border-bottom: 1px solid #fff;
  box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 8px;
  & h1 {
    font-size: 1.4rem;
    font-weight: 700;
    color: rgb(34, 34, 34);
  }
  & p {
    font-size: 0.98rem;
    color: rgb(136, 136, 136);
  }
`;
function Header() {
  return (
    <HeaderWrap>
      <h1>Beauty Product List</h1>
      <p>
        다양한 뷰티 제품을 한눈에 확인하세요
        <br />
        https://dummyjson.com/products API 사용 예제
      </p>
    </HeaderWrap>
  );
}

export default Header;
