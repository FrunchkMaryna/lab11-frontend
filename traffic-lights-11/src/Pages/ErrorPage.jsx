import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="hero min-h-[50vh] bg-base-200 rounded-box shadow-xl">
      <div className="hero-content text-center">
        <div className="max-w-md">
      
          <h1 className="text-9xl font-bold text-primary">404</h1>
          
        
          
          <p className="py-6 text-lg">
           
          </p>
          

          <Link to="/" className="btn btn-primary btn-wide">
            Повернутися на головну
          </Link>
        </div>
      </div>
    </div>
  );
}