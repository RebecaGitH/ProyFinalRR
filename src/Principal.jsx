import { Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './Principal.css';

function Card() {
    return (
        <div className="uno">
            <div className="presentacion-navidad">
                <h1>FELIZ NAVIDAD</h1>
                <p>
                    Bienvenidos a este espacio navideño donde celebramos la unión, la gratitud y la alegría de compartir en estas fechas tan especiales.
                </p>
            </div>

            <div className="fila-cards">
                <div className="tarjeta-simple">
                    <img src="/Snpy1.jpg" alt="Snoopy navideño" />
                    <h3>✨ Feliz Navidad ✨</h3>
                    <h5>Un regalo de amor y esperanza</h5>
                    <p>
                        Que esta Navidad llene tu hogar de alegría, tu corazón de paz y tu vida de momentos inolvidables. Que nunca falten los motivos para sonreír, los sueños por cumplir y las personas con quienes compartirlos.
                    </p>
                    <p className="detalle-texto">
                        En diciembre los pequeños gestos, una palabra amable o un abrazo sincero hacen toda la diferencia.
                    </p>
                    <h5>¡Te deseo una hermosa Navidad!</h5>
                </div>

                <div className="tarjeta-simple">
                    <img src="/Mc.jpg" alt="Decoración navideña" />
                    <h3>🎄 Merry Christmas 🎄</h3>
                    <h4>Que la magia nunca termine</h4>
                    <p>
                        Que la magia de la Navidad ilumine cada uno de tus días, que la esperanza renueve tus ilusiones y que el próximo año llegue cargado de nuevas oportunidades, amor, salud y muchas bendiciones.
                    </p>
                    <p className="detalle-texto">
                        Las luces y los villancicos nos recuerdan lo valioso de detenernos a agradecer lo vivido durante el año.
                    </p>
                    <h5>¡Felices fiestas y un próspero Año Nuevo!</h5>
                </div>

                <div className="tarjeta-simple">
                    <img src="/i6.jpg" alt="Detalle navideño" />
                    <h3>✨ Feliz Navidad ✨</h3>
                    <h5>Un regalo de amor y esperanza</h5>
                    <p>
                        Que esta Navidad llene tu hogar de alegría, tu corazón de paz y tu vida de momentos inolvidables. Que nunca falten los motivos para sonreír, los sueños por cumplir y las personas con quienes compartirlos.
                    </p>
                    <p className="detalle-texto">
                        Compartir la mesa y el tiempo con quienes queremos es uno de los mejores regalos de estas fiestas.
                    </p>
                    <h5>¡Te deseo una hermosa Navidad!</h5>
                </div>

                <div className="tarjeta-simple">
                    <img src="/i2.jpg" alt="Espíritu navideño" />
                    <h3>🎄 Merry Christmas 🎄</h3>
                    <h4>Que la magia nunca termine</h4>
                    <p>
                        Que la magia de la Navidad ilumine cada uno de tus días, que la esperanza renueve tus ilusiones y que el próximo año llegue cargado de nuevas oportunidades, amor, salud y muchas bendiciones.
                    </p>
                    <p className="detalle-texto">
                        Cerramos el año con ilusión, deseando que la paz y la armonía acompañen a cada familia.
                    </p>
                    <h5>¡Felices fiestas y un próspero Año Nuevo!</h5>
                </div>
            </div>
        </div>
    );
}

function Carrusel() {
    return (
        <div className="dos">
            <div className="intro-seccion">
                <h2>Galería navideña</h2>
                <p>Recorre estas imágenes pensadas para transmitir el espíritu y la calidez de la Navidad.</p>
            </div>

            <div id="carouselExampleIndicators" className="carousel slide carousel-fade marco-carrusel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
                </div>

                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/Snpy1.jpg" className="d-block img-carrusel" alt="Slide 1" />
                        <div className="texto-slide">
                            <h4>Alegría navideña</h4>
                            <p>Un rincón lleno de ternura y buenos deseos para estas fiestas.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/Mc.jpg" className="d-block img-carrusel" alt="Slide 2" />
                        <div className="texto-slide">
                            <h4>Luces de diciembre</h4>
                            <p>Cada brillo nos recuerda la ilusión de compartir en familia.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/CY.jpg" className="d-block img-carrusel" alt="Slide 3" />
                        <div className="texto-slide">
                            <h4>Paz y unión</h4>
                            <p>Momentos tranquilos para agradecer y renovar la esperanza.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/i1.jpg" className="d-block img-carrusel" alt="Slide 4" />
                        <div className="texto-slide">
                            <h4>Espíritu de fiesta</h4>
                            <p>Días especiales para regalar sonrisas y palabras amables.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/i5.jpg" className="d-block img-carrusel" alt="Slide 5" />
                        <div className="texto-slide">
                            <h4>Rumbo al Año Nuevo</h4>
                            <p>Cerramos diciembre con gratitud y ganas de seguir adelante.</p>
                        </div>
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}

function Grilla() {
    return (
        <div>
            <div className="intro-seccion">
                <h2>Postales de diciembre</h2>
                <p>Una selección de recuerdos y detalles navideños para disfrutar en estas fiestas.</p>
            </div>

            <div className="tres">
                <div className="gri">
                    <img src="/i1.jpg" alt="1" />
                    <p className="pie-foto">Noche de luces</p>
                </div>
                <div className="gri">
                    <img src="/i2.jpg" alt="2" />
                    <p className="pie-foto">Dulce espera</p>
                </div>
                <div className="gri">
                    <img src="/i3.jpg" alt="3" />
                    <p className="pie-foto">Deseos de paz</p>
                </div>
                <div className="gri">
                    <img src="/i4.jpg" alt="4" />
                    <p className="pie-foto">Tiempo en casa</p>
                </div>
                <div className="gri">
                    <img src="/i5.jpg" alt="5" />
                    <p className="pie-foto">Alegría compartida</p>
                </div>
                <div className="gri">
                    <img src="/i6.jpg" alt="6" />
                    <p className="pie-foto">Cierre de año</p>
                </div>
            </div>
        </div>
    );
}

function Estados() {
    const [dia, setDia] = useState(1);

    const sumar = () => {
        if (dia < 25) {
            setDia(dia + 1);
        }
    };

    const restar = () => {
        if (dia > 1) {
            setDia(dia - 1);
        }
    };

    const reiniciar = () => {
        setDia(1);
    };

    const obtenerFrase = () => {
        if (dia === 25) {
            return "¡Llegamos al 25 de diciembre, Feliz Navidad! Que reine la paz y la alegría en tu hogar.";
        }
        if (dia >= 15) {
            return "Ya falta poco para Navidad, se siente el espíritu navideño y las ganas de celebrar juntos.";
        }
        return "Comienza la cuenta regresiva de diciembre, un mes lleno de encuentros y buenos deseos.";
    };

    return (
        <div className="cuatro">
            <div className="caja-simple">
                <h2>Diciembre — {dia} de 25</h2>
                <p className="subtitulo-estado">Contador navideño hasta Nochebuena y Navidad</p>
                <p className="frase-estado">{obtenerFrase()}</p>
                <p className="nota-navidad">
                    Cada día de diciembre es una oportunidad para compartir buenos momentos y preparar el corazón para la Navidad.
                </p>

                <div className="mt-3">
                    <button type="button" className="btn btn-dark me-2" onClick={sumar}>
                        Sumar día
                    </button>
                    <button type="button" className="btn btn-outline-dark me-2" onClick={restar}>
                        Restar día
                    </button>
                    <button type="button" className="btn btn-light border" onClick={reiniciar}>
                        Reiniciar
                    </button>
                </div>
            </div>
        </div>
    );
}

function Libre() {
    return (
        <div className="cinco">
            <div className="caja-simple">
                <h2>Mis deseos navideños</h2>
                <p>Paz, salud y buenos momentos para cerrar el año con alegría y gratitud.</p>

                <img src="/i3.jpg" alt="Navidad" className="foto-libre" />
                <p className="pie-foto mt-2">Celebrando las fiestas con cariño y sencillez</p>

                <div className="mt-2 mb-3">
                    <span className="badge bg-danger me-2">Navidad</span>
                    <span className="badge bg-success">Año Nuevo</span>
                </div>

                <div className="accordion text-start" id="acordeonLibre">
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#itemUno"
                                aria-expanded="true"
                                aria-controls="itemUno"
                            >
                                Lo que más me gusta de Navidad
                            </button>
                        </h2>
                        <div
                            id="itemUno"
                            className="accordion-collapse collapse show"
                            data-bs-parent="#acordeonLibre"
                        >
                            <div className="accordion-body">
                                Compartir en familia, las luces, la música y el ambiente tranquilo de diciembre que nos invita a estar unidos.
                            </div>
                        </div>
                    </div>

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#itemDos"
                                aria-expanded="false"
                                aria-controls="itemDos"
                            >
                                Mi deseo para Año Nuevo
                            </button>
                        </h2>
                        <div
                            id="itemDos"
                            className="accordion-collapse collapse"
                            data-bs-parent="#acordeonLibre"
                        >
                            <div className="accordion-body">
                                Salud, nuevos aprendizajes, tranquilidad y muchas metas cumplidas junto a las personas que queremos.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Principal() {
    return (
        <div className="contenedor">
            <div className="titulo">
                <h1>NAVIDAD</h1>
                <p className="subtitulo-portada">Celebrando la magia, la paz y la unión de diciembre</p>
            </div>

            <div className="menu">
                <ul className="menu1">
                    <li><Link to="/"><button type="button" className="btn btn-light">Card</button></Link></li>
                    <li><Link to="/Carrusel"><button type="button" className="btn btn-light">Carrusel</button></Link></li>
                    <li><Link to="/Grilla"><button type="button" className="btn btn-light">Grilla</button></Link></li>
                    <li><Link to="/Estados"><button type="button" className="btn btn-light">Estados</button></Link></li>
                    <li><Link to="/Libre"><button type="button" className="btn btn-light">Libre</button></Link></li>
                </ul>
            </div>

            <div className="contenido">
                <Routes>
                    <Route path="/" element={<Card />} />
                    <Route path="/Card" element={<Card />} />
                    <Route path="/Carrusel" element={<Carrusel />} />
                    <Route path="/Grilla" element={<Grilla />} />
                    <Route path="/Estados" element={<Estados />} />
                    <Route path="/Libre" element={<Libre />} />
                </Routes>
            </div>

            <div className="redes">
                <h2>Redes sociales</h2>
                <p className="texto-redes">Comparte el espíritu navideño</p>
                <ul className="redes1">
                    <li>
                        <a href="https://youtube.com/shorts/y_o4rg7HtTM?si=Y2Ee4TmvO0Opoj4w">
                            <button type="button" className="btn btn-secondary boton-red">
                                <img src="/logoy.jpg" alt="YouTube" className="img-red" />
                                <span>Youtube</span>
                            </button>
                        </a>
                    </li>
                    <li>
                        <a href="https://vt.tiktok.com/ZSsmFwydc/">
                            <button type="button" className="btn btn-secondary boton-red">
                                <img src="/logot.jpg" alt="TikTok" className="img-red" />
                                <span>TikTok</span>
                            </button>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <button type="button" className="btn btn-secondary boton-red">
                                <img src="/logoi.jpg" alt="Instagram" className="img-red" />
                                <span>Instagram</span>
                            </button>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <button type="button" className="btn btn-secondary boton-red">
                                <img src="/logof.jpg" alt="Facebook" className="img-red" />
                                <span>Facebook</span>
                            </button>
                        </a>
                    </li>
                </ul>
            </div>

            <div className="footer">
                <h1>Rebeca Esther Rojas Morejón</h1>
                <p className="texto-footer">Proyecto navideño 2026</p>
            </div>
        </div>
    );
}

export default Principal;