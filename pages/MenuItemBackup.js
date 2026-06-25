import React from "react";
import styles from "../styles/Menu.module.css";

function MenuItem({item ,depth}) {
  return item.submenu && item.submenu.length > 0 ? (
     <li>
        <button>
            {item.title}
            {depth > 1 ? (
                <span className={styles.ArrowRight}></span>
             ) : (
                <span className={styles.ArrowDown}></span>
             )}
        </button>
    </li>
    ) : (
    <li>{item.title}</li>
    );
}

export default MenuItem;