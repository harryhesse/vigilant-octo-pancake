import { Button } from "../components/ui/Button";
import { Separator } from "../components/ui/Separator";

import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.png";
import service3 from "../assets/service3.jpg";
import { Link } from "react-router";

export default function BookPage() {
  return (
    <section className="section">
      <h1>Book Your Session</h1>
      <div className="book-grid">
        <Link to={"/schedule/1"} className="book-link">
          <div className="card">
            <img src={service1} alt="" />
            <div>
              <h3>Beginner Pilates</h3>
              <p>
                Start your journey to strength and flexibility—perfect for
                beginners!
              </p>
              <Separator />
              <p>30 min</p>
              <p>50€</p>
            </div>
            <div>
              <Button>Book Now</Button>
            </div>
          </div>
        </Link>

        <Link to={"/schedule/2"} className="book-link">
          <div className="card">
            <img src={service2} alt="" />
            <div>
              <h3>Advanced Pilates</h3>
              <p>
                Push your limits and master advanced techniques for total body
                transformation.
              </p>
              <Separator />
              <p>30 min</p>
              <p>50€</p>
            </div>
            <div>
              <Button>Book Now</Button>
            </div>
          </div>
        </Link>

        <Link to={"/schedule/3"} className="book-link">
          <div className="card">
            <img src={service3} alt="" />
            <div>
              <h3>Reformer Pilates</h3>
              <p>
                Maximize your strength, flexibility, and muscle tone with the
                power of the Reformer.
              </p>
              <Separator />
              <p>30 min</p>
              <p>50€</p>
            </div>
            <div>
              <Button>Book Now</Button>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
