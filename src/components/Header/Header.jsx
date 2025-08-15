import React from "react";
import styles from "./Header.module.scss";
import Shield from '../../assets/img/ShieldCheck.svg'
import Credit from '../../assets/img/CreditCard.svg'
import Truck from '../../assets/img/Truck.svg'
import Logo from '../../assets/img/Logo.svg'
import Magnifying from '../../assets/img/MagnifyingGlass.svg'
import User from '../../assets/img/UserCircle.svg'
import Heart from '../../assets/img/Heart.svg'
import Shopping from '../../assets/img/ShoppingCart.svg'
import Vector from '../../assets/img/Vector.svg'



const Header = () => {
  return (
    <header className={styles.headerTop}>
      <div className={styles.navBar}>
        <div className={styles.Group35}>
          <div className={styles.Logo}>
            <img src={Logo} alt="" />
          </div>
        </div>
        <div className={styles.search}>
          <input type="text" placeholder="O que você está buscando?" />
          <div className={styles.mag}>
            <img src={Magnifying} alt="" srcset="" />
          </div>

        </div>
        <div className={styles.icons}>

          <img src={Vector} className={styles.Group} alt="" />
          <img src={Heart} className={styles.Group1} alt="" />
          <img src={User} className={styles.Group1} alt="" />
          <img src={Shopping} className={styles.Group1} alt="" />

        </div>

      </div>






      <div className={styles.Top}>
        <div className={styles.Frame}>
          <div className={styles.Group833}>
            <div className={styles.Group844}>
              <img src={Shield} alt="ShieldCheck" className={styles.icon} />
              <div className={styles.Compra}>
                <span>
                  Compra <strong className={styles.highlight}>100% segura</strong>
                </span>
              </div>
             

            </div>
           
          </div>
          {/* <div className={styles.item}>
            <img src={Truck} alt="Truck" className={styles.icon} />
            <span>
              <strong className={styles.highlight}>Frete grátis</strong> acima de R$ 200
            </span>
          </div>
          <div className={styles.item}>
            <img src={Credit} alt="Credit" className={styles.icon} />

            <span>
              <strong className={styles.highlight}>Parcele</strong> suas compras
            </span>
          </div> */}
        </div>
      </div>



    </header>
  );
};

export default Header;
