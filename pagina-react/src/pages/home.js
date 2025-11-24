function Home() {
  return (
    <div className="container mt-4">
      <h1>Bienvenido al reino de Hallownest</h1>
      <p>
        Este sitio es una versión simplificada de la wiki de Hollow Knight. Aquí se encuentra una
        breve descripción del mundo, personajes, historia y habilidades principales.
      </p>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card">
            <img src="https://preview.redd.it/i-made-an-updated-version-of-the-map-of-hallownest-v0-stlj4z26hz8d1.png?width=1080&crop=smart&auto=webp&s=07ef475f57ed6a7dd91e5464ad9c5ecc44b86f03" className="card-img-top" alt="Hallownest" />
            <div className="card-body">
              <h5 className="card-title">Hallownest</h5>
              <p className="card-text">Un antiguo reino lleno de misterios y criaturas extrañas.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <img src="https://cdn.wikimg.net/en/hkwiki/images/3/32/Pale-King.png" className="card-img-top" alt="King" />
            <div className="card-body">
              <h5 className="card-title">El rey palido</h5>
              <p className="card-text">El Rey Pálido es un antiguo Wyrm que se convirtió en el rey de Hallownest, trayendo inteligencia y prosperidad a sus habitantes.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqBVvNFH1IQzO9tY5xGYZt0Utzo1LstjjDqw&s" className="card-img-top" alt="Poderes" />
            <div className="card-body">
              <h5 className="card-title">Poderes</h5>
              <p className="card-text">Habilidades obtenidas a lo largo de la aventura.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
