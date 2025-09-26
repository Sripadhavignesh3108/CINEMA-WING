import Image from "next/image";
import styles from "./mainpage.module.scss`";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <img
          className={styles.logo}
          src={"https://res.cloudinary.com/dx9mwtnbf/image/upload/v1758797307/CiNEMA_WiNGS_LOGO_16_qsjihb.png"}
          alt="Next.js logo"
          width={180}
          // height={38}
        />
      </main>
      <footer className={styles.footer}>
      </footer>
    </div>
  );
}
