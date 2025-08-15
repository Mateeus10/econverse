import React from "react";
import styles from "./ProdutoCard.module.scss";
import { Product } from "../../types/Produto";

interface Props {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onClick }) => {
  return (
    <div className={styles.card} onClick={() => onClick(product)}>
      <img
        src={product.photo}
        alt={product.productName}
        className={styles.image}
      />
      <h3 className={styles.name}>{product.productName}</h3>
      <p className={styles.price}>
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
    </div>
  );
};

export default ProductCard;