import saltoDesolador from './imagenes/Salto desolador.jpeg';

function Habilidades() {
  return (
    <div className="container mt-4">
      <h1>Habilidades</h1>

      <div className="row">

        <div className="col-md-4 mt-3">
          <div className="card">
            <img src="https://pm1.aminoapps.com/7099/a75b19002414ad1a3271ace2e731b9b77f3dfe8fr1-662-511v2_00.jpg" className="card-img-top" alt="Habilidad 1" />
            <div className="card-body">
              <h5 className="card-title">Espectro aulladores</h5>
              <p className="card-text">Sacude a los enemigos con un ALMA estridente.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mt-3">
          <div className="card">
            <img src={saltoDesolador} className="card-img-top" alt="Habilidad 2" />
            <div className="card-body">
              <h5 className="card-title">Salto desolador</h5>
              <p className="card-text">Golpea el suelo con la intensa fuerza del ALMA. Esta fuerza puede destruir a los enemigos o derribar estructuras frágiles.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Habilidades;
