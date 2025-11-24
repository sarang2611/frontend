import React from "react";


const CopyRight = () => {
  return (
    <div>
      <p style={{textAlign: 'center', fontSize: '11px', backgroundColor: 'var(--secondary)', color: 'var(--body)'}}>&copy; {new Date().getFullYear()} | EShopZ | All Right Reserved </p>
    </div>
  );
}

export default CopyRight;