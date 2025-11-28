# attack-shop
codes principais para uma mini aquisição de fotos 

 <!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <title>ATTACK SHOP</title>
</head>

<body>
    <header>
        <div class="logo">
            <h2>ATTACK SHOP</h2>
        </div>
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Produtos</a></li>
                <li><a href="#">Sobre Nós</a></li>
                <li><a href="#">Contato</a></li>
            </ul>
        </nav>
    </header>
    <main class="container">
        <div class="tech-box">
            <div class="box"></div>
            <div class="box"></div>
            <div class="box"></div>
            <div class="box"></div>
        </div>


        <div class="list">
            <div class="item active">
                <div class="product-img">
                    <img src="img/camera.webp" alt="Câmera de Segurança">
                </div>
                <div class="content">
                    <p class="product-tag">Monitorammento constante</p>
                    <p class="product-name">Câmera IP Bullet</p>
                    <p class="description">Quer mais segurança em sua recidência, apresentamos a você as câmeras da
                        Intelbras. As melhores câmeras para sua melhor experiência de "vigiar" sua casa contra perigos
                        eminentes!</p>
                    <button class="btn">Saiba mais!</button>
                </div>

            </div>

            <div class="item">
                <div class="product-img">
                    <img src="img/cerca.webp" alt="Cerca Elétrica">
                </div>
                <div class="content">
                    <p class="product-tag">Previnir de invasor</p>
                    <p class="product-name">Cerca Elétrica Industrial</p>
                    <p class="description">Proteja seu patrimônio com nossas cercas elétricas de alta qualidade.
                        Oferecemos soluções eficazes para garantir a segurança do seu espaço, com instalação
                        profissional e manutenção confiável!</p>
                    <button class="btn">Saiba mais!</button>
                </div>
            </div>

            <div class="item">
                <div class="product-img">
                    <img src="img/motor.webp" alt="Motor de Portão">
                </div>
                <div class="content">
                    <p class="product-tag">Parceria Garen</p>
                    <p class="product-name">Portões automatizados!</p>
                    <p class="description">Facilite o acesso à sua propriedade com nossos motores de portão automáticos.
                        Projetados para oferecer conveniência e segurança, nossos motores são ideais para residências e
                        empresas!</p>
                    <button class="btn">Saiba mais!</button>
                </div>
            </div>

            <div class="item">
                <div class="product-img">
                    <img src="img/Elgin.png" alt="Climatizador de ar">
                </div>
                <div class="content">
                    <p class="product-tag">lançamentos</p>
                    <p class="product-name">Climatizadores Elgin</p>
                    <p class="description">Mantenha seu ambiente fresco e confortável com nossos climatizadores de ar
                        Elgin. Perfeitos para qualquer espaço, nossos climatizadores oferecem eficiência energética e
                        desempenho superior. OPS: fazemos Manutenão também!!</p>
                    <button class="btn">Saiba mais!</button>
                </div>
            </div>

        </div>

        <div class="arrows">
            <button class="arrow-btn" id="prev">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#fff" class="bi bi-caret-left"
                    viewBox="0 0 16 16">
                    <path
                        d="M10 12.796V3.204L4.519 8zm-.659.753-5.48-4.796a1 1 0 0 1 0-1.506l5.48-4.796A1 1 0 0 1 11 3.204v9.592a1 1 0 0 1-1.659.753" />
                </svg>
            </button>
            <button class="arrow-btn" id="next">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#fff" class="bi bi-caret-right"
                    viewBox="0 0 16 16">
                    <path
                        d="M6 12.796V3.204L11.481 8zm.659.753 5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753" />
                </svg>
            </button>
        </div>

        <div class="indicators">
            <div class="numbers">01</div>
            <div class="dots">
                <div class="dot active"></div>
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>

    </main>
</body>
<script src="script.js"></script>

</html>
