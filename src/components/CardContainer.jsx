import { sites } from "../data/sites"
import LinkCard from "./LinkCard"
import styles from "./LinkCard.module.css"

export default function CardContainer () {
    return (
        
        <section className={styles.cardContainer}>
            {sites.map((site) => (
                <LinkCard
                    key={site.id}
                    title={site.title}
                    desc={site.description}
                    link={site.link}
                    color={site.color}
                />
            ))}
        </section>
        
    )
}

       