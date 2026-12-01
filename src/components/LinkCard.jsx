
import styles from "./LinkCard.module.css";
export default function LinkCard({title, desc, link, color}) {
    const cardStyle = color ? { "--card-accent" : color } : undefined;
    return (
        <a className={styles.card} style={cardStyle} href={`https://${link}`}>
            <p className={styles.link}>{link}</p>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{desc}</p>
        </a>
    )
}