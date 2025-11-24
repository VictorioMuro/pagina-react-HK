function Personajes() {
  return (
    <div className="container mt-4">
      <h1>Personajes</h1>

      <div className="row">

        <div className="col-md-4 mt-3">
          <div className="card">
            <img src="https://i.pinimg.com/736x/bb/37/d7/bb37d7fa672c214927367b146cb09cc6.jpg" className="card-img-top" alt="Personaje 1" />
            <div className="card-body">
              <h5 className="card-title">Caballerito</h5>
              <p className="card-text">El "caballerito" de Hollow Knight es el protagonista del juego, un ser sin nombre creado por el Rey Pálido como una vasija para contener la infección. Es uno de los muchos hijos del Rey Pálido y la Dama Blanca, nacidos en el Abismo y llenos del poder del Vacío. Su misión es aventurarse en el reino en ruinas de Hallownest para detener la infección que consume a sus habitantes</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mt-3">
          <div className="card">
            <img src="https://www.korosenai.es/wp-content/uploads/2018/02/hornet-hollow-knight.jpg" className="card-img-top" alt="Personaje 2" />
            <div className="card-body">
              <h5 className="card-title">Hornet</h5>
              <p className="card-text">Hornet es una misteriosa princesa protectora de las ruinas de Hallownest, un personaje importante en Hollow Knight y la protagonista de la secuela, Hollow Knight: Silksong. Aunque su nombre significa "avispa", es una guerrera arácnida que usa una aguja e hilo para luchar, y se la conoce por su gran habilidad y destreza.  </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Personajes;
