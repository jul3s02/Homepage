
import { sites } from "../data/sites"
import { NavLink, Outlet } from "react-router-dom"
import CardContainer from "../components/CardContainer"
import styles from "./Home.module.css"

function Home() {
  return (
    <>
      <section className={styles.textContainer}>
        <h1 className={styles.welcome}>Välkommen till min sida!</h1>
        <p className={styles.text}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae consequuntur incidunt reiciendis corrupti commodi voluptatem ullam maiores nemo. Maiores ipsum necessitatibus iste expedita, neque libero quaerat consequuntur reprehenderit omnis facilis.</p>
      </section>
      <CardContainer />
    </>
  )
}

export default Home