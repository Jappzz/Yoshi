import React from "react";
import styles from "./style.module.scss";
import { Link } from 'react-router-dom';

export const Homepage = () => {
  return (
    <div className={styles.body}>
      <section className={styles.section_header}>
        <h1 className={styles.logo}>Yoshi.com</h1>
        <h2 className={styles.title}>Este site tem como finalidade proporcionar ao usuário a gestão de seus contatos.</h2>
      </section>

      <section className={styles.section_buttons}>
        <h3 className={styles.title}>Você pode acessar sua conta existente ou criar uma nova.</h3>
        <div className={styles.buttons}>
          <Link to="/register">
            <button className="buttons">Cadastrar-se</button>
          </Link>
          <p className={styles.title}>ou</p>
          <Link to="/login">
            <button className="buttons">Entrar</button>
          </Link>
        </div>
      </section>
    </div>
  );
};
