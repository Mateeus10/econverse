import React, { useState } from "react";
import ProductCard from "../components/ProdutoCard/ProdutoCard";
import ProductModal from "../components/ProductModal/ProdutoModal";
import { Product } from "../types/Produto";
import { ProdutoArray } from "../types/Produtos"; 
import styles from "./Home.module.scss";

const Home: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className={styles.container}>
      <h1>Vitrine de Produtos</h1>

      <div className={styles.grid}>
        {ProdutoArray.map((product, index) => (
          <ProductCard
            key={index}
            product={product}
            onClick={setSelectedProduct}
          />
        ))}
      </div>

      {/* Modal de produto */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Home;
