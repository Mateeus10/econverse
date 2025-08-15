import React from "react";
import styles from "./ProdutoModal.module.scss";
import { Product } from "../../types/Produto";

interface Props {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<Props> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>
          X
        </button>
        <img
          src={product.photo}
          alt={product.productName}
          className={styles.image}
        />
        <h2>{product.productName}</h2>
        <p className={styles.price}>
          {product.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>
        <p>{product.descriptionShort}</p>
      </div>
    </div>
  );
};

export default ProductModal;