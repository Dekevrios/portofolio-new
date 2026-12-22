import GreetingCard from "./components/GreetingCard";
import SkillsSection from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import profileImg from "./assets/8419a8ad1c2f3f244f5f9e2c34149562.jpg";
import './App.css';


export default function App() {
  return (
     <main class ="container">
        <GreetingCard />

        <section class="myself">
            <div class="name_display">
                <h2>Fikri Ilham Maulana</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Praesentium vitae tempora sapiente nesciunt necessitatibus.
                    Nihil veritatis laudantium enim impedit sit dolorem, consectetur, laboriosam repellat numquam explicabo adipisci voluptatibus. Harum, architecto.
                </p>
            </div>
            <div class="my_image">
                <img src={profileImg} alt="Foto Profil" />
            </div>
        </section>
    {/* test */}
        <SkillsSection />
        <ProjectSection />
      </main>
  );
}
