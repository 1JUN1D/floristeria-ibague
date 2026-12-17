// ===================================
// PRODUCTOS - Flore Ibagué
// ÚNICA lista de productos del sitio: la usan catalogo.html y todas las páginas de /landing/.
// Para cambiar un precio, nombre, foto u ocultar un producto, se cambia SOLO aquí.
// Las rutas de las fotos van desde la raíz del sitio (assets/...).
// ===================================

const products = [
            {
                id: 1,
                name: "Para Ti con Cariño",
                price: 19000,
                image: "assets/foto81.webp",
                description: "Mini bouquet de margaritas amarillas en cartulina negra con mensaje 'Para Ti' escrito a mano y lazo dorado. El detalle más económico y tierno. Pequeño en tamaño pero grande en significado. Perfecto para sorpresas rápidas y emotivas.",
                categories: ["flores-amarillas", "bouquets", "precio-bajo"],
                hidden: true
            },
                        {
                id: 2,
                name: "Rosa Eterna Mini",
                price: 19000,
                image: "assets/foto84.webp",
                description: "Mini bouquet con 1 rosa eterna amarilla dorada envuelta en papel blanco con lazo amarillo y texto personalizado. El detalle más económico y duradero. Perfecto para expresar cariño con un regalo que nunca se marchita.",
                categories: ["flores-amarillas", "rosas-eternas", "precio-bajo"],
                hidden: true
            },
            {
                id: 3,
                name: "Te Quiero Solar",
                price: 23000,
                image: "assets/foto60.webp",
                description: "Mini bouquet con 1 girasol envuelto en cartulina negra con mensaje 'Te Quiero' y lazo amarillo. El detalle más económico y tierno para expresar amor. Incluye tarjeta personalizada. Pequeño en tamaño, grande en significado.",
                categories: ["flores-amarillas", "girasoles", "precio-bajo"],
                hidden: true
            },
            {
                id: 4,
                name: "Girasol Poético",
                price: 32000,
                image: "assets/foto83.webp",
                description: "1 girasol presentado en cartulina negra con texto personalizado escrito a mano y lazo dorado. Detalle artístico y sentimental que combina la belleza del girasol con palabras desde el corazón. Regalo original y emotivo.",
                categories: ["girasoles", "precio-bajo"],
                hidden: true
            },
            {
                id: 5,
                name: "Poema Amarillo",
                price: 45000,
                image: "assets/foto69.webp",
                description: "Bouquet de pompones amarillos envuelto en cartulina negra con texto poético escrito a mano y lazo amarillo. Detalle artístico y sentimental que combina flores con palabras de amor. Regalo original y económico cargado de significado.",
                categories: ["flores-amarillas", "pompones", "precio-bajo"],
                hidden: true
            },
            {
                id: 6,
                name: "Frescura Amarilla",
                price: 49000,
                image: "assets/foto78.webp",
                description: "Bouquet sencillo y fresco de margaritas amarillas con follaje verde envuelto en papel durazno. Detalle económico y alegre que transmite optimismo y buenos deseos. Perfecto para gestos espontáneos llenos de color y vitalidad.",
                categories: ["flores-amarillas", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 7,
                name: "Sol Amarillo",
                price: 54000,
                image: "assets/foto53.webp",
                description: "Bouquet alegre de pompones amarillos abundantes envueltos en papel turquesa. Incluye tarjeta personalizada. Detalle fresco, vibrante y económico que transmite energía positiva y alegría pura. Perfecto para iluminar cualquier momento.",
                categories: ["flores-amarillas", "pompones", "precio-bajo"],
                hidden: true
            },
            {
                id: 8,
                name: "Dulce Sorpresa Solar",
                price: 58000,
                image: "assets/foto74.webp",
                description: "Bouquet divertido con girasoles, margaritas de color fucsia, gomitas y quipitos envuelto en cartulina negra. Incluye tarjeta personalizada. Combinación creativa de flores y dulces perfecta para sorprender con alegría y sabor.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "precio-bajo"]
            },
            {
                id: 9,
                name: "Elegancia Soleada",
                price: 71000,
                image: "assets/foto27.webp",
                description: "Bouquet encantador con 3 girasoles, nubes (gypsophila) y follaje verde. Envuelto en papel coreano rosa y blanco con lazo. Detalle sencillo pero luminoso que transmite alegría y admiración con estilo delicado.",
                categories: ["girasoles", "coreano", "precio-bajo"]
            },
            {
                id: 10,
                name: "Ramillete del Sol",
                price: 71000,
                image: "assets/foto38.webp",
                description: "Bouquet compacto y colorido con 1 girasol central, rosas rosadas, flores surtidas en tonos vibrantes. Envuelto en papel coreano rosa con lazo. Detalle económico pero lleno de vida y alegría, perfecto para sorpresas espontáneas.",
                categories: ["rosas", "girasoles", "bouquets", "precio-bajo"]
            },
                        {
                id: 11,
                name: "Rosas Eternas Rojas",
                price: 78000,
                image: "assets/foto65.webp",
                description: "Elegante caja redonda negra con 4 rosas eternas rojas con perlas, follaje verde y lazo rojo satinado, incluye tarjeta personalizada con mensaje especial. Un regalo duradero y romántico que simboliza un amor eterno.",
                categories: ["rosas-eternas", "rosas", "cajas", "precio-bajo"]
            },
            {
                id: 12,
                name: "Giras en Mi Mente",
                price: 95000,
                image: "assets/foto20.webp",
                description: "Detalle especial con 1 girasol central rodeado de flores surtidas en tonos rosa y blanco, acompañado de 4 chocolates Ferrero Rocher y tarjeta personalizada. Envuelto en papel coreano rosa. Regalo dulce y encantador.",
                categories: ["girasoles", "chocolates", "precio-bajo"]
            },
            {
                id: 13,
                name: "Trío Nocturno",
                price: 75000,
                image: "assets/foto73.webp",
                description: "Bouquet elegante con 3 girasoles grandes y follaje verde envuelto en cartulina negra. Incluye tarjeta personalizada. Contraste sofisticado entre el amarillo dorado y el negro que transmite distinción y carácter. Detalle con personalidad.",
                categories: ["flores-amarillas", "girasoles", "precio-bajo"]
            },
            {
                id: 14,
                name: "Corazón Floral con Nutella",
                price: 93000,
                image: "assets/foto33.webp",
                description: "Bouquet en forma de corazón con 3 girasoles, manzanilla y follaje en papel negro elegante. Incluye Nutella y tarjeta personalizada. Detalle creativo y original que combina flores, dulzura y amor en una presentación única.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "precio-bajo"]
            },
                        {
                id: 15,
                name: "Dulce Serenidad",
                price: 84000,
                image: "assets/foto4.webp",
                description: "Bouquet delicado con gerberas rosadas, claveles suaves y follaje verde natural. Envuelto en elegante papel coreano bicolor rosa y blanco con lazo decorativo. Detalle tierno perfecto para gestos espontáneos llenos de cariño.",
                categories: ["gerberas", "coreano", "precio-bajo"]
            },
            {
                id: 16,
                name: "Tres Veces Te Amo",
                price: 84000,
                image: "assets/foto21.webp",
                description: "Elegante bouquet con 3 girasoles envueltos en cartulina negra con dulce incluido y lazo amarillo. Presentación moderna y sofisticada que contrasta la calidez del girasol con la elegancia del negro. Detalle con personalidad.",
                categories: ["girasoles", "precio-bajo"]
            },
            {
                id: 17,
                name: "Brillo Natural",
                price: 88000,
                image: "assets/foto55.webp",
                description: "Bouquet encantador con 3 girasoles, astromelias blancas y clavellinas en papel coreano bicolor blanco y negro. Combinación fresca y luminosa con tarjeta personalizada. Detalle sencillo pero elegante que transmite calidez y admiración.",
                categories: ["flores-amarillas", "girasoles", "coreano", "precio-bajo"]
            },
            {
                id: 18,
                name: "Bouquet Rústico Solar",
                price: 88000,
                image: "assets/foto66.webp",
                description: "Bouquet con 3 girasoles, eucalipto, manzanilla y decoración natural envuelto en papel kraft con lazo lavanda. Estilo rústico y elegante con tarjeta de la marca. Combinación campestre que transmite calidez y autenticidad.",
                categories: ["flores-amarillas", "girasoles", "bouquets", "precio-bajo"]
            },
            {
                id: 19,
                name: "Girasol Poético con Ferrero",
                price: 84000,
                image: "assets/foto70.webp",
                description: "Bouquet con girasoles, margaritas y 3 chocolates Ferrero Rocher en cartulina negra con texto poético escrito a mano. Combinación de flores, dulzura y sentimiento. Detalle creativo y romántico que habla directo al corazón.",
                categories: ["girasoles", "chocolates", "precio-bajo"],
                hidden: true
            },
            {
                id: 20,
                name: "Girasol con Globo Especial",
                price: 84000,
                image: "assets/foto82.webp",
                description: "Bouquet con girasol, astromelias blancas y eucalipto envuelto en papel blanco elegante. Incluye globo corazón dorado personalizado. Detalle encantador y festivo ideal para celebraciones especiales y sorpresas con mucho cariño.",
                categories: ["girasoles", "bouquets", "precio-bajo"]
            },
            {
                id: 21,
                name: "Te Quiero Rosado",
                price: 84000,
                image: "assets/foto85.webp",
                description: "Delicado bouquet de rosas rosadas con abundante gypsophila (nube) envuelto en papel blanco estilo coreano. Un detalle romántico y tierno ideal para expresar amor con suavidad y elegancia. Incluye tarjeta personalizada.",
                categories: ["rosas", "bouquets", "coreano", "precio-bajo"],
                hidden: true
            },
            {
                id: 22,
                name: "Te Amo Rosado",
                price: 75000,
                image: "assets/foto104.webp",
                description: "Delicado bouquet de rosas rosadas con eucalipto envuelto en papel blanco estilo minimalista. Sencillo, fresco y romántico. El detalle perfecto para decir 'te amo' con elegancia y naturalidad sin necesidad de excesos.",
                categories: ["rosas", "bouquets", "coreano", "precio-bajo"],
                hidden: true
            },
                        {
                id: 23,
                name: "Detalle Natural",
                price: 65000,
                image: "assets/foto15.webp",
                description: "Ramo fresco con 3 gerberas moradas, astromelias y margaritas blancas acompañadas de solidago verde. Envuelto en papel decorativo con tarjeta de la marca. Detalle económico y bonito perfecto para expresar gratitud y cariño sincero.",
                categories: ["gerberas", "bouquets", "precio-bajo"]
            },
                        {
                id: 24,
                name: "Rosas Eternas Bouquet",
                price: 88000,
                image: "assets/foto79.webp",
                description: "Bouquet de 8 rosas eternas amarillas doradas con moñito blanco decorado en papel fotográfico con corazones. Diseño delicado y duradero que simboliza amor imperecedero. Regalo sofisticado que no se marchita y perdura en el tiempo.",
                categories: ["rosas-eternas", "precio-bajo"]
            },
            {
                id: 25,
                name: "Cuatro Soles con Margarita",
                price: 125000,
                image: "assets/foto57.webp",
                description: "Bouquet delicado con 4 girasoles y margaritas blancas decorado en papel coreano rosa. Combinación fresca y alegre que equilibra la calidez del girasol con la pureza de la margarita. Detalle encantador para cualquier ocasión.",
                categories: ["flores-amarillas", "girasoles", "coreano", "precio-bajo"]
            },
            {
                id: 26,
                name: "Elegancia Oscura",
                price: 98000,
                image: "assets/foto59.webp",
                description: "Bouquet de 4 girasoles grandes con follaje verde y solidago envuelto en elegante cartulina negra con tarjeta personalizada. Contraste sofisticado entre el amarillo radiante y el negro que transmite distinción y carácter único.",
                categories: ["flores-amarillas", "girasoles", "precio-bajo"]
            },
            {
                id: 27,
                name: "Cuarteto con Ferrero",
                price: 98000,
                image: "assets/foto63.webp",
                description: "Bouquet festivo con 4 girasoles grandes, 4 chocolates Ferrero Rocher, tarjeta de feliz día y lazo naranja en papel negro. Combinación perfecta entre flores y dulzura para celebrar momentos especiales con estilo y sabor.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "precio-bajo"]
            },
            {
                id: 28,
                name: "Elegancia en Negro",
                price: 101000,
                image: "assets/foto86.webp",
                description: "Bouquet premium de rosas rojas intensas con follaje de eucalipto, envuelto en papel negro elegante con lazo de cinta negra. Presentación sofisticada y moderna que combina pasión y distinción. El regalo perfecto para impresionar.",
                categories: ["rosas", "bouquets", "coreano", "precio-bajo"],
                hidden: true
            },
                        {
                id: 29,
                name: "Encanto Sencillo",
                price: 110000,
                image: "assets/foto14.webp",
                description: "Bouquet compacto y encantador con gerberas rosadas y clavellinas blancas envueltas en papel coreano rosa. Detalle sencillo pero impactante que demuestra cariño con estilo. Ideal para sorpresas espontáneas y gestos del corazón.",
                categories: ["gerberas", "coreano", "precio-bajo"]
            },
            {
                id: 30,
                name: "Trío Ferrero Solar",
                price: 107000,
                image: "assets/foto61.webp",
                description: "Bouquet con 3 girasoles coronados con 3 chocolates Ferrero Rocher, decoración de follaje y lazo rojo en papel negro elegante. Combinación irresistible de flores y dulzura con tarjeta personalizada. Regalo con carácter y sabor.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "precio-bajo"]
            },
            {
                id: 31,
                name: "Sorpresa con Globo",
                price: 114000,
                image: "assets/foto68.webp",
                description: "Arreglo en caja con 3 girasoles, yicsu (gypsophila) y globo personalizado dorado. Presentación festiva con lazo amarillo y tarjeta. Detalle especial ideal para esposas, madres y personas queridas que merecen un regalo con significado.",
                categories: ["girasoles", "cajas", "precio-bajo"]
            },
            {
                id: 32,
                name: "Elegancia en Cartuchos",
                price: 172000,
                image: "assets/foto45.webp",
                description: "Bouquet nupcial con 10 cartuchos blancos (calas) atados con cinta de encaje y perlas. Diseño minimalista y refinado que transmite sofisticación absoluta. Perfecto para novias con estilo moderno y elegante.",
                categories: ["novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 33,
                name: "Dulzura Rosada",
                price: 157000,
                image: "assets/foto48.webp",
                description: "Bouquet de novia con rosas rosadas y blancas acompañadas de yicsu delicado. Envuelto con cinta dorada. Obsequio incluido: ramillete del novio a juego. Detalle tierno y romántico para parejas que combinan sus accesorios.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 34,
                name: "Reina de Pompones",
                price: 135000,
                image: "assets/foto54.webp",
                description: "Ramo grande con 4 paquetes de pompones amarillos en decoración tipo reina. Envuelto en papel blanco elegante. Arreglo voluminoso y llamativo que irradia alegría y positivismo. Ideal para sorprender con abundancia y color dorado.",
                categories: ["flores-amarillas", "pompones", "precio-bajo"]
            },
            {
                id: 35,
                name: "Corazón de Pompones",
                price: 135000,
                image: "assets/foto71.webp",
                description: "Caja en forma de corazón rosa repleta de pompones amarillos decorados con 2 mariposas doradas. Incluye tarjeta personalizada. Diseño romántico y original que combina la calidez del amarillo con la forma del amor. Regalo encantador.",
                categories: ["flores-amarillas", "pompones", "cajas", "precio-bajo"],
                hidden: true
            },
            {
                id: 36,
                name: "Pureza Solar",
                price: 125000,
                image: "assets/foto64.webp",
                description: "Bouquet delicado con 5 girasoles y margaritas blancas envuelto en papel coreano rosa. Incluye tarjeta personalizada. Combinación luminosa y fresca que transmite paz, alegría y buenos deseos. Ideal para sorpresas con encanto natural.",
                categories: ["girasoles", "bouquets", "precio-bajo"]
            },
            {
                id: 37,
                name: "Ternura Rosada",
                price: 175000,
                image: "assets/foto50.webp",
                description: "Bouquet compacto y redondo con claveles rosados, rosas en tonos pastel y yicsu. Diseño esférico delicado que transmite dulzura y romanticismo. Perfecto para novias que aman los tonos suaves y la feminidad.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 38,
                name: "Coral y Nieve",
                price: 168000,
                image: "assets/foto51.webp",
                description: "Bouquet nupcial con rosas coral, claveles blancos, yicsu y eucalipto. Decorado con elegante lazo lavanda. Incluye ramillete del novio. Combinación fresca y moderna que aporta un toque de color sin perder la elegancia nupcial.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 39,
                name: "Mi Niña Bella",
                price: 147000,
                image: "assets/foto97.webp",
                description: "Bouquet clásico de rosas rojas intensas envueltas en papel crema/beige con lazo rojo. Presentación limpia, elegante y atemporal. El ramo perfecto para decir 'te quiero' con estilo y sencillez.",
                categories: ["rosas", "bouquets", "coreano", "precio-medio"]
            },
            {
                id: 40,
                name: "Rosas y Ferrero Dorado",
                price: 169000,
                image: "assets/foto101.webp",
                description: "Bouquet de rosas rojas con 4 Ferrero Rocher y abundante follaje verde, envuelto en papel con interior dorado y lazo. La combinación perfecta de flores y chocolate para un regalo irresistible y delicioso.",
                categories: ["amor-amistad", "rosas", "bouquets", "chocolates", "precio-medio"]
            },
            {
                id: 41,
                name: "Vestido Campestre",
                price: 146000,
                image: "assets/foto18.webp",
                description: "Ramo encantador con 3 girasoles, margaritas, claveles rosados, rosas y follaje verde. Envuelto en papel kraft natural con lazo rojo. Combinación campestre y alegre que transmite frescura y buenos deseos.",
                categories: ["rosas", "girasoles", "bouquets", "precio-bajo"]
            },
            {
                id: 42,
                name: "Princesa Rosada",
                price: 85000,
                image: "assets/foto88.webp",
                description: "Elegante bouquet de rosas rosadas con ramas de eucalipto, envuelto en papel blanco y rosa con lazo delicado. Estilo coreano fresco y romántico con tarjeta decorativa. Perfecto para sorprender a alguien especial con dulzura y estilo.",
                categories: ["rosas", "bouquets", "coreano", "precio-bajo"]
            },
                        {
                id: 43,
                name: "Jardín de Primavera",
                price: 130000,
                image: "assets/foto1.webp",
                description: "Bouquet fresco y encantador con gerberas rosadas, pompones, manzanilla, rosas y claveles. Combinación delicada que transmite alegría y ternura. Envuelto en papel decorativo con tarjeta de la marca. Ideal para sorprender con frescura y color.",
                categories: ["rosas", "gerberas", "bouquets", "precio-bajo"]
            },
                        {
                id: 44,
                name: "Alegría Campestre",
                price: 142000,
                image: "assets/foto16.webp",
                description: "Bouquet colorido con gerberas rosadas, rosas, follaje verde y pompones en tonos variados. Presentación envuelta con tarjeta personalizada. Arreglo fresco y vibrante que transmite felicidad, vitalidad y buenos deseos para cualquier ocasión.",
                categories: ["rosas", "gerberas", "bouquets", "precio-bajo"]
            },
            {
                id: 45,
                name: "Dulzura Floral",
                price: 142000,
                image: "assets/foto91.webp",
                description: "Hermoso bouquet con hortensia rosada, rosas en tonos pastel, mini rosas blancas y claveles verdes, envuelto en papel crema y lila con lazo suave. Una mezcla delicada y sofisticada que transmite ternura y cariño sincero.",
                categories: ["rosas", "bouquets", "premium", "precio-bajo"]
            },
            {
                id: 46,
                name: "Blancura Celestial",
                price: 195000,
                image: "assets/foto42.webp",
                description: "Bouquet nupcial de rosas blancas con yicsu (gypsophila) abundante. Clásico y delicado, perfecto para ceremonias tradicionales. Transmite inocencia y amor puro. Presentación compacta y elegante con acabado impecable.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 47,
                name: "Siete Soles con Ferrero",
                price: 149000,
                image: "assets/foto76.webp",
                description: "Bouquet generoso con 7 girasoles y 3 chocolates Ferrero Rocher envuelto en papel negro y amarillo con follaje. Incluye tarjeta personalizada. Combinación perfecta entre flores radiantes y dulzura para un regalo memorable.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "precio-medio"]
            },
            {
                id: 48,
                name: "Perfección en Rosa y Astromelias",
                price: 149000,
                image: "assets/foto89.webp",
                description: "Bouquet mixto de rosas rosadas con astromelias blancas, gypsophila y follaje verde, envuelto en papel verde menta con lazo rosa. Una combinación exquisita de texturas y aromas que transmite amor puro y perfección.",
                categories: ["rosas", "bouquets", "premium", "precio-medio"]
            },
                        {
                id: 49,
                name: "Terroncito de Amor",
                price: 153000,
                image: "assets/foto102.webp",
                description: "Bouquet encantador de rosas rojas con gerberas rosadas y ramas de eucalipto, envuelto en papel rosa y crema con lazo rojo y tarjeta personalizada. La mezcla perfecta entre dulzura y pasión en un solo ramo.",
                categories: ["rosas", "bouquets", "gerberas", "coreano", "precio-medio"]
            },
            {
                id: 50,
                name: "Pasión con Perlas",
                price: 198000,
                image: "assets/foto52.webp",
                description: "Bouquet de novia con rosas rojas, blancas y rosadas decoradas con perlas y yicsu. Incluye ramillete del novio a juego. Diseño romántico que combina colores intensos con detalles delicados. Perfecto para bodas llenas de amor.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 51,
                name: "Siete Soles",
                price: 169000,
                image: "assets/foto56.webp",
                description: "Bouquet espectacular con 7 girasoles grandes acompañados de nubes (gypsophila). Decorado en papel coreano rosa con estampado 'Love'. Arreglo luminoso y generoso que transmite admiración y amor sincero. Tarjeta incluida.",
                categories: ["flores-amarillas", "girasoles", "coreano", "precio-medio"]
            },
            {
                id: 52,
                name: "Mi Corazón Derretido",
                price: 155000,
                image: "assets/foto109.webp",
                description: "Bouquet de rosas rojas con gypsophila y caja de Ferrero Rocher, envuelto en papel rosa con diseño mármol dorado y lazo rosa. Un regalo que combina romance y dulzura en una presentación moderna y llamativa.",
                categories: ["rosas", "bouquets", "chocolates", "coreano", "precio-medio"]
            },
                        {
                id: 53,
                name: "Brisa Lavanda",
                price: 162000,
                image: "assets/foto8.webp",
                description: "Bouquet armonioso que combina hortensias moradas, rosas, gerberas rosadas y astromelias. Envuelto en delicado papel lavanda con lazo. Combinación única de colores que transmite elegancia, misterio y romanticismo.",
                categories: ["rosas", "gerberas", "bouquets", "precio-medio"]
            },
            {
                id: 54,
                name: "Amanecer Dorado",
                price: 162000,
                image: "assets/foto24.webp",
                description: "Bouquet delicado con 3 girasoles, clavellinas, rosas en tonos durazno y nubes (gypsophila). Envuelto en papel blanco con lazo. Combinación suave y luminosa que transmite paz, esperanza y cariño genuino.",
                categories: ["rosas", "girasoles", "bouquets", "precio-medio"],
                hidden: true
            },
            {
                id: 55,
                name: "Sol y Pasión",
                price: 162000,
                image: "assets/foto29.webp",
                description: "Bouquet impactante con 3 girasoles, rosas rojas, follaje verde y nubes. Envuelto en papel blanco y negro elegante. Combinación clásica que fusiona la energía del sol con la intensidad del amor. Tarjeta personalizada incluida.",
                categories: ["rosas", "girasoles", "bouquets", "precio-medio"]
            },
            {
                id: 56,
                name: "Pureza Natural",
                price: 210000,
                image: "assets/foto41.webp",
                description: "Bouquet de novia con rosas blancas y eucalipto verde. Diseño elegante y minimalista con tallos envueltos en cinta blanca. Transmite frescura, pureza y sofisticación. Ideal para novias que buscan un estilo natural y romántico.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 57,
                name: "Romance Bicolor",
                price: 207000,
                image: "assets/foto46.webp",
                description: "Bouquet de novia con rosas rojas y blancas entrelazadas con yicsu abundante. Combinación clásica que simboliza amor apasionado y pureza. Diseño redondo y compacto con acabado impecable para una boda memorable.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 58,
                name: "Serenidad Blanca",
                price: 213000,
                image: "assets/foto47.webp",
                description: "Bouquet nupcial con astromelias blancas y rosas en tonos crema con follaje verde. Atado con cuerda natural estilo rústico. Combinación fresca y delicada que transmite paz y armonía. Ideal para bodas al aire libre.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
                        {
                id: 59,
                name: "Explosión de Color",
                price: 166000,
                image: "assets/foto19.webp",
                description: "Bouquet vibrante con 2 girasoles, 2 gerberas, boca de dragón, nubes, margaritas y solidago. Envuelto en papel coreano rosa. Mezcla multicolor llena de vida y alegría que celebra cada momento con intensidad.",
                categories: ["girasoles", "gerberas", "bouquets", "precio-medio"]
            },
            {
                id: 60,
                name: "Mi Amor Bonito",
                price: 168000,
                image: "assets/foto110.webp",
                description: "Bouquet de rosas rojas con eucalipto envuelto en papel rosa suave con lazo rojo y tarjeta personalizada. Estilo coreano elegante y romántico con un toque natural. El equilibrio perfecto entre sencillez y sofisticación para expresar amor.",
                categories: ["rosas", "bouquets", "coreano", "precio-medio"]
            },
                        {
                id: 61,
                name: "Canasta Dulce Rosa",
                price: 175000,
                image: "assets/foto13.webp",
                description: "Canasta decorativa con gerberas rosadas intensas, nubes (gypsophila) y margaritas blancas sobre follaje verde. Combinación tierna y fresca que transmite cariño y delicadeza. Perfecta para regalar en cualquier ocasión especial.",
                categories: ["gerberas", "canastas", "precio-medio"]
            },
                        {
                id: 62,
                name: "Jardín del Sol",
                price: 175000,
                image: "assets/foto22.webp",
                description: "Ramo abundante con 3 girasoles, 3 rosas rosadas, 4 gerberas y margaritas con follaje. Envuelto en papel coreano rosa. Combinación exuberante que fusiona la alegría del girasol con la delicadeza de las gerberas y rosas.",
                categories: ["rosas", "girasoles", "gerberas", "bouquets", "precio-medio"]
            },
            {
                id: 63,
                name: "Nube de Rosas",
                price: 225000,
                image: "assets/foto43.webp",
                description: "Bouquet redondo de rosas blancas con base de yicsu (gypsophila). Diseño esférico compacto y sofisticado. Cada rosa transmite elegancia y distinción. Perfecto para novias que desean un ramo clásico con presencia imponente.",
                categories: ["rosas", "novia", "precio-medio"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 64,
                name: "Soleado con Dulzura",
                price: 180000,
                image: "assets/foto36.webp",
                description: "Bouquet encantador con 6 girasoles rodeados de clavellinas rosadas en papel coreano decorado con margaritas. Incluye dulce y tarjeta personalizada. Combinación fresca y tierna perfecta para expresar cariño con un toque especial.",
                categories: ["girasoles", "coreano", "chocolates", "precio-medio"]
            },
            {
                id: 65,
                name: "Te Amaré Para Siempre",
                price: 180000,
                image: "assets/foto87.webp",
                description: "Espectacular ramo redondo de abundantes rosas rojas rodeadas de gypsophila, con cinta personalizada 'Te Amo' y envoltura rosa translúcida estilo coreano. Un regalo grandioso que grita amor eterno. Ideal para aniversarios y declaraciones.",
                categories: ["rosas", "bouquets", "coreano", "premium", "precio-medio"]
            },
            {
                id: 66,
                name: "Cálido Amor",
                price: 188000,
                image: "assets/foto17.webp",
                description: "Bouquet radiante con 5 girasoles protagonistas acompañados de astromelias, claveles y eucalipto. Envuelto en elegante papel verde menta con lazo. Transmite calidez, energía positiva y amor sincero. Ideal para iluminar cualquier día.",
                categories: ["girasoles", "bouquets", "precio-medio"]
            },
            {
                id: 67,
                name: "Jardín de Ensueño",
                price: 191000,
                image: "assets/foto90.webp",
                description: "Lujoso bouquet mixto con hortensia lila, rosas rosadas, mini rosas, claveles y alstroemeria, envuelto en papel azul turquesa con lazo elegante. Una explosión de color y frescura que evoca un jardín de fantasía. Arreglo premium para ocasiones especiales.",
                categories: ["rosas", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 68,
                name: "Corazón Solar Hermoso",
                price: 194000,
                image: "assets/foto72.webp",
                description: "Caja corazón blanca con 9 girasoles, follaje y nubes. Incluye cartel decorativo 'Para la más hermosa'. Diseño romántico y luminoso que combina la calidez del girasol con el símbolo del amor. Regalo premium para momentos especiales.",
                categories: ["girasoles", "cajas", "precio-medio"]
            },
                        {
                id: 69,
                name: "Fusión Silvestre",
                price: 201000,
                image: "assets/foto3.webp",
                description: "Ramo exuberante y llamativo con gerberas en tonos rosa y fucsia, margaritas y rosas. Presentación abundante envuelta en papel periódico decorativo con lazo rosado. Diseño moderno con personalidad que transmite energía y pasión.",
                categories: ["rosas", "gerberas", "bouquets", "precio-medio"]
            },
                        {
                id: 70,
                name: "Romance Coreano",
                price: 201000,
                image: "assets/foto9.webp",
                description: "Hermoso bouquet con rosas en tonos pastel, gerbera, margaritas, tulipán y alelís. Decorado en elegante estilo coreano con papel rosa suave. Combinación romántica y delicada perfecta para enamorar desde la primera mirada.",
                categories: ["rosas", "gerberas", "bouquets", "coreano", "precio-medio"]
            },
            {
                id: 71,
                name: "Cumpleaños Radiante",
                price: 201000,
                image: "assets/foto37.webp",
                description: "Caja elegante repleta de girasoles con globo burbuja personalizado 'Feliz Cumpleaños Amor'. Arreglo festivo y luminoso ideal para celebraciones especiales. Presentación premium con tarjeta incluida que hace de cada cumpleaños un momento mágico.",
                categories: ["girasoles", "cajas", "precio-medio", "cumpleanos"],
                hidden: true
            },
            {
                id: 72,
                name: "Gracia Nupcial",
                price: 262000,
                image: "assets/foto44.webp",
                description: "Bouquet de novia con rosas blancas, lirios elegantes y yicsu. Combinación sofisticada que aporta volumen y textura. Los lirios añaden un toque de distinción y fragancia. Ideal para ceremonias formales y elegantes.",
                categories: ["rosas", "novia", "premium", "precio-alto"],
                gift: "Incluye ramillete para Novio"
            },
            {
                id: 73,
                name: "Caja Noir de Girasoles",
                price: 194000,
                image: "assets/foto67.webp",
                description: "Caja redonda negra elegante con 7 girasoles, moño decorativo y tarjeta personalizada. Diseño moderno y sofisticado que combina la calidez del girasol con la elegancia del negro. Pieza central perfecta para decorar con distinción.",
                categories: ["flores-amarillas", "girasoles", "cajas", "precio-medio"]
            },
            {
                id: 74,
                name: "Nube de Amor",
                price: 201000,
                image: "assets/foto106.webp",
                description: "Abundante bouquet mixto de rosas rojas, rosas rosadas, claveles rosados y eucalipto, envuelto en papel blanco con lazo rosa. Una nube de flores llena de color y romanticismo que transmite amor en cada pétalo. Perfecto para ocasiones especiales.",
                categories: ["rosas", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 75,
                name: "Caja Elegancia Negra",
                price: 204000,
                image: "assets/foto40.webp",
                description: "Caja redonda negra con girasoles abundantes y follaje verde, decorada con lazo de cinta amarilla dorada. Contraste elegante y moderno entre el negro y el amarillo radiante. Arreglo sofisticado ideal para quienes buscan un regalo con estilo único.",
                categories: ["girasoles", "cajas", "precio-medio"]
            },
            {
                id: 76,
                name: "Queen of My Heart",
                price: 204000,
                image: "assets/foto100.webp",
                description: "Elegante arreglo de rosas rojas de tallo largo con eucalipto en jarrón de vidrio transparente con cinta negra. Estilo moderno y sofisticado que realza la belleza natural de las rosas. Un regalo con presencia que perdura por días.",
                categories: ["rosas", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 77,
                name: "Esplendor Dorado",
                price: 207000,
                image: "assets/foto32.webp",
                description: "Ramo espectacular con 10 girasoles grandes rodeados de nubes (gypsophila) y follaje verde. Envuelto en papel blanco elegante. Arreglo generoso y luminoso que transmite admiración, gratitud y energía positiva desbordante.",
                categories: ["girasoles", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 78,
                name: "Rosa Perfecta Escalera",
                price: 207000,
                image: "assets/foto105.webp",
                description: "Espectacular ramo de rosas rojas dispuestas en forma escalonada con papel negro transparente y mensaje personalizado de feliz cumpleaños. Presentación única tipo escalera que impacta visualmente. Ideal para cumpleaños y celebraciones especiales.",
                categories: ["rosas", "bouquets", "coreano", "premium", "precio-medio", "cumpleanos"]
            },
            {
                id: 79,
                name: "Rosas y Lirios en Jarrón",
                price: 207000,
                image: "assets/foto108.webp",
                description: "Elegante arreglo de rosas rojas con lirios amarillos, helechos y follaje verde en jarrón de vidrio con lazo rojo. Combinación clásica y sofisticada con aroma exquisito que llena cualquier espacio de vida y color. Ideal para decorar y regalar.",
                categories: ["rosas", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 80,
                name: "Corazón Eterno Aniversario",
                price: 213000,
                image: "assets/foto77.webp",
                description: "Caja corazón grande con rosas eternas doradas y blancas rodeadas de nubes. Cartel 'Feliz Aniversario' en forma de corazón. Diseño lujoso y duradero que simboliza amor eterno. Regalo perfecto para celebrar años de amor.",
                categories: ["rosas-eternas", "cajas", "premium", "precio-medio"]
            },
            {
                id: 81,
                name: "Enamoradito de Ti",
                price: 260000,
                image: "assets/foto341.webp",
                description: "Caja negra en forma de corazón repleta de rosas rojas frescas, con 3 chocolates Ferrero Rocher, lazo negro satinado e incluye tarjeta personalizada. Elegante, romántica y llena de pasión para sorprender a esa persona especial.",
                categories: ["rosas", "cajas", "chocolates", "premium", "precio-alto"]
            },
                        {
                id: 82,
                name: "Corazón de Gerberas",
                price: 217000,
                image: "assets/foto2.webp",
                description: "Espectacular arreglo en forma de corazón con abundantes gerberas rosadas rodeadas de nubes (gypsophila). Presentación en elegante papel coreano rosa. Un regalo romántico e impactante que roba suspiros y deja huella.",
                categories: ["gerberas", "coreano", "premium", "precio-medio"]
            },
            {
                id: 83,
                name: "Rosas y Sol",
                price: 217000,
                image: "assets/foto23.webp",
                description: "Bouquet premium con 4 girasoles, 12 rosas rosadas, follaje verde y boca de dragón. Envuelto en papel blanco elegante con lazo rosa. Arreglo sofisticado y generoso que combina romance y luminosidad en perfecta armonía.",
                categories: ["rosas", "girasoles", "bouquets", "premium", "precio-medio"],
                hidden: true
            },
            {
                id: 84,
                name: "Celebración Dorada",
                price: 217000,
                image: "assets/foto26.webp",
                description: "Caja blanca con 6 girasoles, 4 chocolates Ferrero Rocher, nubes y globo de aniversario dorado. Presentación festiva con lazo dorado. Regalo completo que combina flores, dulzura y celebración en un solo detalle inolvidable.",
                categories: ["girasoles", "cajas", "chocolates", "precio-medio"],
                hidden: true
            },
            {
                id: 85,
                name: "Canasta Preciosa",
                price: 217000,
                image: "assets/foto28.webp",
                description: "Canasta de mimbre natural con 3 girasoles, rosas rojas, follaje verde abundante y nubes. Arreglo clásico y elegante que combina la pasión de las rosas con la calidez del girasol. Perfecto para sorprender con estilo rústico.",
                categories: ["rosas", "girasoles", "canastas", "precio-medio"]
            },
            {
                id: 86,
                name: "Canasta Perfección Roja",
                price: 217000,
                image: "assets/foto99.webp",
                description: "Hermosa canasta blanca de mimbre repleta de rosas rojas de tallo largo con lazo rojo y cinta personalizada. Presentación clásica y abundante que transmite amor y generosidad. Ideal para decorar y regalar en cualquier ocasión especial.",
                categories: ["rosas", "canastas", "premium", "precio-medio"],
                hidden: true
            },
            {
                id: 87,
                name: "Decena Dorada Premium",
                price: 250000,
                image: "assets/foto75.webp",
                description: "Bouquet espectacular con 10 girasoles grandes, mariposas decorativas, follaje verde y 8 chocolates Ferrero Rocher. Envuelto en papel negro y amarillo con lazo rojo. Arreglo de alto impacto que combina abundancia, belleza y dulzura.",
                categories: ["flores-amarillas", "girasoles", "chocolates", "premium", "precio-alto"]
            },
            {
                id: 88,
                name: "Galaxia de Girasoles",
                price: 231000,
                image: "assets/foto34.webp",
                description: "Impresionante ramo circular con 13 girasoles decorados con mariposas doradas en papel negro. Diseño espectacular y moderno que transmite poder, admiración y grandeza. Presentación de alto impacto con tarjeta personalizada.",
                categories: ["flores-amarillas", "girasoles", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 89,
                name: "Cascada Imperial",
                price: 296000,
                image: "assets/foto49.webp",
                description: "Bouquet de novia en cascada con rosas blancas, yicsu y follaje verde cayendo en forma de lágrima. Diseño clásico y majestuoso que transmite elegancia suprema. Ideal para novias que buscan un ramo con presencia y dramatismo.",
                categories: ["rosas", "novia", "premium", "precio-alto"],
                gift: "Incluye ramillete para Novio"
            },
                        {
                id: 90,
                name: "Elegancia con Tulipanes",
                price: 239000,
                image: "assets/foto6.webp",
                description: "Bouquet sofisticado que combina gerberas con tulipanes rosados, pompones blancos y alelís. Presentación en papel coreano bicolor con lazo. Mezcla exclusiva de texturas y tonos que transmite distinción y romanticismo.",
                categories: ["gerberas", "bouquets", "coreano", "premium", "precio-medio"]
            },
                        {
                id: 91,
                name: "Fiesta Floral",
                price: 239000,
                image: "assets/foto11.webp",
                description: "Ramo abundante y festivo con gerberas, margaritas, rosas, claveles y corona decorativa. Incluye 2 globos de helio que añaden un toque celebratorio. Envuelto en papel coreano rosa con corazones. Ideal para cumpleaños y celebraciones.",
                categories: ["rosas", "gerberas", "bouquets", "coreano", "precio-medio", "cumpleanos"]
            },
            {
                id: 92,
                name: "Canasta Primaveral",
                price: 239000,
                image: "assets/foto30.webp",
                description: "Canasta decorativa con 3 girasoles, rosas en tonos durazno, lisianthus verde, nubes y follaje. Presentación con lazo naranja. Arreglo fresco y armonioso que llena cualquier espacio de vida, color y elegancia natural.",
                categories: ["rosas", "girasoles", "canastas", "precio-medio"]
            },
                        {
                id: 93,
                name: "Festival Floral con Ferrero",
                price: 239000,
                image: "assets/foto39.webp",
                description: "Ramo generoso con girasoles, gerberas rosadas y fucsia, rosas rojas y amarillas, claveles y pompones. Incluye caja de Ferrero Rocher. Envuelto en papel coreano rosa. Combinación festiva de flores y dulzura para momentos inolvidables.",
                categories: ["rosas", "girasoles", "gerberas", "bouquets", "chocolates", "premium", "precio-alto"]
            },
            {
                id: 94,
                name: "Mariposas Doradas",
                price: 239000,
                image: "assets/foto62.webp",
                description: "Impresionante ramo con 13 girasoles decorados con 4 mariposas doradas y moño elegante en papel negro. Incluye tarjeta del día de las flores amarillas. Diseño espectacular y simbólico que transmite admiración y grandeza.",
                categories: ["flores-amarillas", "girasoles", "premium", "precio-alto"]
            },
                        {
                id: 95,
                name: "Canasta Arcoíris",
                price: 243000,
                image: "assets/foto12.webp",
                description: "Canasta de mimbre natural repleta de gerberas multicolores en tonos rojo, naranja, amarillo, rosa y blanco con follaje verde abundante. Arreglo vibrante y alegre que llena de vida cualquier espacio. Presentación rústica y elegante.",
                categories: ["gerberas", "canastas", "precio-medio"]
            },
            {
                id: 96,
                name: "Tierno Amor Bicolor",
                price: 243000,
                image: "assets/foto96.webp",
                description: "Bouquet romántico de rosas rojas con claveles rosados y abundante gypsophila, envuelto en papel negro con corte decorativo y mariposa dorada. Combinación clásica y tierna que mezcla pasión con dulzura en una presentación moderna.",
                categories: ["rosas", "bouquets", "coreano", "precio-alto"]
            },
                        {
                id: 97,
                name: "Corazón Multicolor",
                price: 265000,
                image: "assets/foto5.webp",
                description: "Impresionante caja negra en forma de corazón repleta de gerberas multicolores: fucsia, naranja, amarillo, blanco y rosa. Arreglo vibrante y alegre que irradia felicidad. Incluye tarjeta personalizada y lazo decorativo.",
                categories: ["gerberas", "cajas", "premium", "precio-alto"]
            },
                        {
                id: 98,
                name: "Esplendor en Base",
                price: 272000,
                image: "assets/foto7.webp",
                description: "Arreglo floral premium en elegante base cilíndrica blanca con gerberas, rosas, margaritas, astromelias, eucalipto, rosas mini y claveles. Diseño abundante y sofisticado con lazo fucsia que decora cualquier espacio con lujo.",
                categories: ["rosas", "gerberas", "cajas", "premium", "precio-alto"]
            },
                        {
                id: 99,
                name: "Torre de Pasión",
                price: 285000,
                image: "assets/foto10.webp",
                description: "Lujoso arreglo en caja cilíndrica blanca con gerberas, pompones, rosas naturales rojas y rosadas, y clavellinas. Coronado con elegante lazo fucsia. Diseño imponente que combina dulzura y pasión en un solo detalle memorable.",
                categories: ["rosas", "gerberas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 100,
                name: "Reina de las Rosas",
                price: 298000,
                image: "assets/foto93.webp",
                description: "Imponente hat box rosa repleta de más de 40 rosas en tonos rosa intenso y rojo. Una presentación que desborda romance y elegancia. El regalo más impactante para demostrar un amor grande e inolvidable.",
                categories: ["rosas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 101,
                name: "Corazón de Rosas",
                price: 308000,
                image: "assets/foto98.webp",
                description: "Espectacular bouquet con rosas rojas formando un corazón en el centro, rodeadas de rosas blancas y gypsophila, con mariposa decorativa. Envuelto en papel blanco y negro con diseño geométrico. Una declaración de amor hecha arte floral.",
                categories: ["rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 102,
                name: "Corazón de Sol",
                price: 311000,
                image: "assets/foto31.webp",
                description: "Caja corazón blanca repleta de girasoles con nubes y cartel decorativo 'Para la más hermosa'. Diseño romántico y luminoso que combina amor y alegría. Regalo premium perfecto para declaraciones especiales y momentos únicos.",
                categories: ["girasoles", "cajas", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 103,
                name: "Celebración Completa",
                price: 311000,
                image: "assets/foto58.webp",
                description: "Arreglo premium en caja con 6 girasoles, chocolates Ferrero Rocher, globo burbuja 'Feliz Día' y peluche de gato. Regalo completo que combina flores, dulzura, diversión y ternura. Perfecto para cumpleaños y celebraciones especiales.",
                categories: ["flores-amarillas", "girasoles", "cajas", "chocolates", "premium", "precio-alto", "cumpleanos"],
                hidden: true
            },
            {
                id: 104,
                name: "Para la Más Bonita",
                price: 311000,
                image: "assets/foto107.webp",
                description: "Gran bouquet con abundantes rosas rojas, claveles, alstroemeria rosada y cinta personalizada 'Por Bonita', envuelto en papel kraft dorado. Un homenaje floral imponente para la mujer más especial. Arreglo premium de máxima elegancia.",
                categories: ["rosas", "bouquets", "premium", "precio-alto"]
            },
                        {
                id: 105,
                name: "Sinfonía Multicolor",
                price: 375000,
                image: "assets/foto35.webp",
                description: "Ramo espectacular y abundante con girasoles, gerberas rosadas y fucsia, rosas rojas y claveles. Envuelto en elegante papel coreano rosa con estampado decorativo. Explosión de color y alegría que deja sin palabras. Un regalo de alto impacto.",
                categories: ["rosas", "girasoles", "gerberas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 106,
                name: "Majestuosidad de Girasoles",
                price: 408000,
                image: "assets/foto336.webp",
                description: "Bouquet premium con 12 girasoles grandes y abundantes rosas color crema, eucalipto y mariposas doradas, envuelto en papel negro con borde dorado y mensaje “Feliz Cumpleaños”, incluye tarjeta personalizada. Reservar con 2 días de anticipación. Arreglo majestuoso e imponente para ocasiones que merecen lo mejor.",
                categories: ["flores-amarillas", "rosas", "girasoles", "bouquets", "cumpleanos", "premium", "precio-alto"]
            },
            {
                id: 107,
                name: "Amor de Mi Vida",
                price: 540000,
                image: "assets/foto103.webp",
                description: "Impresionante mega bouquet redondo con 100 rosas rojas intensas envueltas en papel blanco con elegante lazo de cinta crema. Una declaración de amor absoluta que deja sin palabras. El regalo más grandioso para el amor de tu vida.",
                categories: ["rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 108,
                name: "Majestuosidad Solar",
                price: 492000,
                image: "assets/foto25.webp",
                description: "Arreglo premium de girasoles abundantes con follaje verde en elegante base cilíndrica blanca con iniciales. Diseño lujoso y sofisticado que irradia energía y positivismo. Pieza central perfecta para decorar espacios con distinción.",
                categories: ["girasoles", "cajas", "premium", "precio-alto"]
            },
            {
                id: 109,
                name: "Dulce Amor con Peluche",
                price: 530000,
                image: "assets/foto94.webp",
                description: "Combo especial que incluye arreglo de rosas rojas y rosadas en base decorativa, peluche grande de Lotso (oso rosa), caja de Ferrero Rocher y chocolate Jet. El regalo más completo y tierno para enamorar. Ideal para cumpleaños y fechas especiales.",
                categories: ["rosas", "cajas", "chocolates", "premium", "precio-alto", "cumpleanos"]
            },
            {
                id: 110,
                name: "Besos Hechos en Flor",
                price: 850000,
                image: "assets/foto95.webp",
                description: "Mega bouquet con abundantes rosas rojas, Ferrero Rocher intercalados, corona decorativa y cinta personalizada, envuelto en papel negro y gris con bordes dorados. Una obra maestra floral para la persona más importante de tu vida.",
                categories: ["rosas", "bouquets", "chocolates", "premium", "precio-alto"]
            },
                        {
                id: 111,
                name: "Dulce Amor",
                price: 226000,
                description: "Hermosa canasta de mimbre con gerberas rosadas, rosas en tonos rosa y blanco, claveles y follaje verde con lazo rosa. Un arreglo tierno y romántico que transmite dulzura y cariño. Ideal para cumpleaños, aniversarios o sorpresas especiales.",
                image: "assets/foto111.webp",
                categories: ["rosas", "canastas", "gerberas", "precio-medio", "cumpleanos"]
            },
                        {
                id: 112,
                name: "Color de Amor",
                price: 246000,
                description: "Caja decorativa blanca con arreglo multicolor de girasoles, gerberas fucsia, baby rose, hortensias verdes y lilas. Explosión de color y alegría perfecta para cumpleaños. Un regalo vibrante que ilumina cualquier espacio.",
                image: "assets/foto112.webp",
                categories: ["cajas", "girasoles", "gerberas", "precio-medio", "cumpleanos"]
            },
            {
                id: 113,
                name: "Unidos por Siempre",
                price: 201000,
                description: "Elegante caja blanca con rosas rosadas y blancas acompañadas de delicado gypsophila. Arreglo clásico y romántico que simboliza amor eterno. Perfecto para aniversarios, pedidas de mano o declaraciones de amor.",
                image: "assets/foto113.webp",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 114,
                name: "Mujer Elegante",
                price: 401000,
                description: "Imponente arreglo en base gris con girasoles, rosas en tonos durazno y crema, eucalipto, claveles y follaje verde. Diseño alto y sofisticado ideal para mujeres elegantes. Perfecto para ocasiones especiales y celebraciones importantes.",
                image: "assets/foto114.webp",
                categories: ["rosas", "girasoles", "premium", "precio-alto"]
            },
            {
                id: 115,
                name: "Tierno Amor",
                price: 230000,
                description: "Caja rosada con rosas blancas y rosadas, 6 Ferrero Rocher intercalados y globo burbuja personalizado con nombre. Un detalle completo y especial que combina flores, chocolates y personalización. Ideal para cumpleaños memorables.",
                image: "assets/foto115.webp",
                categories: ["rosas", "cajas", "chocolates", "precio-medio", "cumpleanos"]
            },
                        {
                id: 117,
                name: "Un Cumpleaños Inolvidable",
                price: 201000,
                description: "Arreglo de cumpleaños con rosas coral y rosadas, gerberas, margaritas blancas, follaje verde, tul blanco decorativo, globo corazón rosado de 'Feliz Cumpleaños' y tarjeta personalizada. Todo lo que necesitas para un cumpleaños perfecto.",
                image: "assets/foto117.webp",
                categories: ["rosas", "gerberas", "precio-medio", "cumpleanos"]
            },
            {
                id: 118,
                name: "Cariñito",
                price: 252000,
                description: "Detalle exclusivo en caja gris con rosas rosadas, lirio oriental, gypsophila y globo burbuja transparente con globos internos rosados y mensaje de 'Feliz Cumpleaños'. Un regalo espectacular para la persona que amas.",
                image: "assets/foto118.webp",
                categories: ["rosas", "cajas", "precio-medio", "cumpleanos"]
            },
            {
                id: 119,
                name: "Jardín Floral",
                price: 272000,
                description: "Canasta de mimbre con lirios orientales fucsia, rosas en tonos rosa, gypsophila rosada y abundante follaje verde con cinta rosada personalizada. Un jardín de flores naturales lleno de color y fragancia. Arreglo premium y elegante.",
                image: "assets/foto119.webp",
                categories: ["rosas", "canastas", "precio-alto"]
            },
            {
                id: 120,
                name: "Mon Amour",
                price: 188000,
                description: "Caja blanca con surtido de flores en tonos rosa y verde, acompañado de globo burbuja con globitos rosados internos y mensaje de 'Happy Birthday' personalizado con nombre. Incluye Ferrero Rocher. Un regalo completo y encantador.",
                image: "assets/foto120.webp",
                categories: ["cajas", "chocolates", "precio-medio"]
            },
                        {
                id: 121,
                name: "Pétalos de Amor",
                price: 168000,
                description: "Delicada caja blanca con rosas blancas, gerberas rosadas y globo burbuja personalizado con globitos rosados internos y mensaje especial. Arreglo tierno y romántico. Perfecto para sorpresas de cumpleaños y fechas especiales.",
                image: "assets/foto121.webp",
                categories: ["rosas", "cajas", "gerberas", "precio-medio", "cumpleanos"]
            },
            {
                id: 122,
                name: "Belleza Floral",
                price: 135000,
                description: "Caja rosada con rosas rojas intensas, astromelias rosadas, clavellinas y eucalipto. Arreglo compacto pero lleno de color y elegancia. La opción más accesible sin sacrificar belleza. Perfecto para sorpresas cotidianas y detalles espontáneos.",
                image: "assets/foto122.webp",
                categories: ["rosas", "cajas", "precio-bajo"]
            },
            {
                id: 123,
                name: "Un Amor tan Dulce",
                price: 155000,
                description: "Canasta de mimbre con rosas rosadas, claveles rosados, margaritas blancas y gypsophila, decorada con mariposa dorada y lazo rosa. Un arreglo dulce y delicado que expresa amor tierno, perfecto para enamorar, sorprender o simplemente alegrar el día de alguien especial.",
                image: "assets/foto340.webp",
                categories: ["rosas", "canastas", "precio-medio"]
            },
            {
                id: 124,
                name: "Un Amour Élégant",
                price: 191000,
                description: "Caja rosada elegante con rosas en tonos rosa claro, decoración especial y globo burbuja con globitos rosados y dorados internos personalizado con nombre. Estilo francés sofisticado. Un detalle premium para personas con gusto exquisito.",
                image: "assets/foto124.webp",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 126,
                name: "Re Enamorado de Ti",
                price: 181000,
                description: "Caja rosada con rosas en tonos rosa y fucsia, claveles, pompones blancos, nubes (gypsophila) y follaje verde con lazo rosa y lila. Un arreglo romántico que grita amor. Ideal para reconquistar, aniversarios y fechas especiales.",
                image: "assets/foto126.webp",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 128,
                name: "Romántico Amor",
                price: 336000,
                description: "Caja premium estilo 'Maison des Fleurs' con rosas rojas intensas acompañadas de bouquet de globos en tonos rosados, plateados y con confeti. Rosas premium para enamorar. Un detalle lujoso y romántico que impacta desde el primer momento.",
                image: "assets/foto128.webp",
                categories: ["rosas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 129,
                name: "Cute You",
                price: 226000,
                description: "Arreglo con rosas lilas, claveles rosados y globo burbuja personalizado con globitos internos lilas y mariposas decorativas. Tonos púrpura y rosa que transmiten dulzura y ternura. Perfecto para cumpleaños especiales.",
                image: "assets/foto129.webp",
                categories: ["rosas", "cajas", "precio-medio", "cumpleanos"],
                hidden: true
            },
            {
                id: 131,
                name: "Clouds in Love",
                price: 115000,
                description: "Caja rosada con pompones blancos y gypsophila abundante que crean un efecto de nube romántica. Arreglo delicado y etéreo en tonos blancos puros. Perfecto para transmitir paz, amor y ternura. Sencillo pero encantador.",
                image: "assets/foto131.webp",
                categories: ["cajas", "pompones", "precio-bajo"]
            },
            {
                id: 132,
                name: "For You the Best Love",
                price: 360000,
                description: "Elegante caja negra con rosas rojas, girasoles y globo burbuja personalizado con mensaje especial y globitos internos. Arreglo sofisticado que combina la pasión de las rosas con la alegría de los girasoles. Un regalo premium inolvidable.",
                image: "assets/foto132.webp",
                categories: ["rosas", "cajas", "girasoles", "premium", "precio-alto"]
            },
            {
                id: 133,
                name: "I Will Always Be There for You",
                price: 243000,
                description: "Caja con rosas rosadas, gypsophila y globo burbuja personalizado con globitos rosados internos y mensaje especial. Incluye foto personalizada. Un detalle emotivo ideal para hermanas, amigas y personas especiales en tu vida.",
                image: "assets/foto133.webp",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 134,
                name: "Mi Brillito de Sol",
                price: 217000,
                description: "Arreglo alegre con girasoles, astromelias, Ferrero Rocher y globo burbuja personalizado con globitos amarillos y dorados internos. Combinación vibrante que irradia felicidad y energía positiva. Perfecto para cumpleaños llenos de alegría.",
                image: "assets/foto134.webp",
                categories: ["girasoles", "chocolates", "precio-medio", "cumpleanos"]
            },
            {
                id: 135,
                name: "Expresión de Amor",
                price: 155000,
                description: "Caja blanca elegante con claveles, astromelias, rosas rosadas, manzanilla y variedad de flores en tonos pasteles. Arreglo fresco y delicado que expresa amor con sutileza y elegancia. Perfecto para sorpresas cotidianas y fechas especiales.",
                image: "assets/foto135.webp",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 136,
                name: "Amor a la Vista",
                price: 238000,
                description: "Caja con abundantes rosas rosadas, astromelias y flores en tonos rosa intenso con globo burbuja personalizado con globitos rosados metálicos internos. Arreglo exuberante y llamativo que conquista a primera vista. Ideal para cumpleaños memorables.",
                image: "assets/foto136.webp",
                categories: ["rosas", "cajas", "precio-medio", "cumpleanos"]
            },
            {
                id: 138,
                name: "Corona Fúnebre Te Amaré para Siempre",
                price: 401000,
                description: "Majestuosa corona fúnebre en trípode con base de pompones y claveles blancos, decorada con lirios orientales, rosas blancas y abundante follaje verde. Un tributo solemne y elegante que honra la memoria de quien partió.",
                image: "assets/foto138.webp",
                categories: ["funebre", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 139,
                name: "Corona Fúnebre Rosada",
                price: 371000,
                description: "Hermosa corona fúnebre en trípode con rosas rosadas, claveles rosados, pompones blancos, margaritas y lazo rosa decorativo. Una despedida llena de dulzura y amor. Ideal para honrar a mujeres especiales.",
                image: "assets/foto139.webp",
                categories: ["funebre", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 140,
                name: "Arreglo Fúnebre Surtido",
                price: 141000,
                description: "Arreglo fúnebre con surtido de flores amarillas y blancas incluyendo crisantemos, pompones y gypsophila con follaje verde y listón personalizado. Un homenaje cálido y luminoso que transmite paz y esperanza.",
                image: "assets/foto140.webp",
                categories: ["funebre", "precio-bajo"],
                hidden: true
            },
            {
                id: 141,
                name: "Cubre Caja en Forma de Cruz",
                price: 208000,
                description: "Elegante cubre caja en forma de cruz elaborado con rosas blancas, lirios orientales, claveles blancos y follaje verde. Un símbolo de fe y esperanza. Homenaje solemne y espiritual para despedir a un ser querido.",
                image: "assets/foto141.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 142,
                name: "Brillante a la Vista del Sol",
                price: 231000,
                description: "Arreglo fúnebre con girasoles radiantes, margaritas blancas y abundante follaje verde. Un tributo lleno de luz y esperanza que celebra la vida. Los girasoles simbolizan admiración y lealtad eterna.",
                image: "assets/foto142.webp",
                categories: ["funebre", "girasoles", "precio-medio"],
                hidden: true
            },
            {
                id: 143,
                name: "Siempre Estarás en Mi Corazón",
                price: 431000,
                description: "Elaborado arreglo fúnebre de dos niveles con portarretrato, rosas rosadas, lirios, gerberas, eucalipto y variedad de flores en tonos rosa, lila y amarillo. Un homenaje personalizado y emotivo que honra la memoria con amor.",
                image: "assets/foto143.webp",
                categories: ["funebre", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 144,
                name: "Luz de Paz",
                price: 439000,
                description: "Imponente corona fúnebre en trípode con pompones blancos, rosas blancas, claveles y gypsophila abundante. Toda en tonos blancos puros que transmiten paz y serenidad. Un tributo elegante y solemne.",
                image: "assets/foto144.webp",
                categories: ["funebre", "pompones", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 145,
                name: "Eterno Recuerdo",
                price: 315000,
                description: "Trípode fúnebre con rosas naranjas, lirios blancos, hortensias verdes y variedad de flores con listón personalizado. Combinación de colores cálidos que celebran la vida. Un homenaje distinguido y memorable.",
                image: "assets/foto145.webp",
                categories: ["funebre", "precio-alto"],
                hidden: true
            },
            {
                id: 146,
                name: "Cubre Caja 20 Rosas Blancas",
                price: 260000,
                description: "Elegante cubre caja con 20 rosas blancas, claveles blancos y abundante follaje verde. Diseño clásico y sobrio que transmite respeto y pureza. Un homenaje digno para despedir a un ser querido.",
                image: "assets/foto146.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 147,
                name: "Cubre Caja 50 Rosas Blancas",
                price: 290000,
                description: "Majestuoso cubre caja con 50 rosas blancas premium y follaje verde con lazo blanco. Un manto de pureza y elegancia que cubre con amor. El tributo más distinguido para una despedida solemne.",
                image: "assets/foto147.webp",
                categories: ["funebre", "premium", "precio-medio"],
                hidden: true
            },
            {
                id: 148,
                name: "Arreglo Fúnebre 40 Rosas",
                price: 275000,
                description: "Arreglo fúnebre con 40 rosas blancas, follaje verde abundante, palmas y lazo blanco con tarjeta personalizada. Un tributo elegante y generoso que expresa profundo respeto y cariño.",
                image: "assets/foto148.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 149,
                name: "Trípode Fúnebre",
                price: 330000,
                description: "Trípode fúnebre con lirios blancos, rosas blancas, claveles, pompones y follaje verde con listón personalizado y lazo blanco. Un tributo clásico y solemne que honra con dignidad y respeto.",
                image: "assets/foto149.webp",
                categories: ["funebre", "precio-alto"],
                hidden: true
            },
            {
                id: 150,
                name: "Fúnebre Elegante",
                price: 476000,
                description: "Imponente trípode fúnebre de gran tamaño con abundantes rosas blancas, gypsophila, palmas y follaje verde en cascada. El arreglo fúnebre más elegante y majestuoso. Un tributo premium para una despedida inolvidable.",
                image: "assets/foto150.webp",
                categories: ["funebre", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 151,
                name: "Corona Fúnebre Clásica",
                price: 328000,
                description: "Corona fúnebre clásica en trípode con base de pompones blancos, rosas blancas en la parte superior, gypsophila y follaje verde. Diseño tradicional y solemne que transmite respeto y paz eterna.",
                image: "assets/foto151.webp",
                categories: ["funebre", "precio-alto"],
                hidden: true
            },
                        {
                id: 152,
                name: "Para Siempre en Mi Corazón",
                price: 371000,
                description: "Espectacular corona fúnebre en trípode con diseño yin-yang combinando pompones blancos y amarillos con gerberas rosadas y fucsia, rosas rojas, girasol y lirios. Una corona única y colorida que celebra la vida con amor.",
                image: "assets/foto152.webp",
                categories: ["funebre", "gerberas", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 153,
                name: "Corona Fúnebre sin Trípode",
                price: 268000,
                description: "Corona fúnebre sin trípode con base de pompones blancos y amarillos, rosas amarillas en la parte superior, follaje verde y listón personalizado. Diseño clásico y versátil para colocar sobre cualquier superficie.",
                image: "assets/foto153.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 154,
                name: "Corona Fúnebre con Trípode",
                price: 313000,
                description: "Corona fúnebre tricolor en trípode con secciones de crisantemos amarillos, pompones blancos y rosas rojas con gypsophila, rodeada de abundante follaje verde y listón personalizado. Un tributo colorido y solemne.",
                image: "assets/foto154.webp",
                categories: ["funebre", "precio-alto"],
                hidden: true
            },
            {
                id: 155,
                name: "Cubre Caja Blanco",
                price: 146000,
                description: "Cubre caja fúnebre con pompones blancos, crisantemos, lirios y gypsophila abundante con listón personalizado. Arreglo sencillo y elegante en tonos blancos puros que transmite paz y serenidad.",
                image: "assets/foto155.webp",
                categories: ["funebre", "precio-bajo"],
                hidden: true
            },
            {
                id: 156,
                name: "Corona Fúnebre Premium",
                price: 521000,
                description: "Espectacular corona fúnebre en trípode con rosas blancas, orquídeas, girasoles, lirios amarillos y gypsophila. Combinación premium de flores selectas que honra con distinción y elegancia. Un tributo majestuoso e inolvidable.",
                image: "assets/foto156.webp",
                categories: ["funebre", "girasoles", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 157,
                name: "Arreglo Fúnebre Rojo y Blanco",
                price: 171000,
                description: "Arreglo fúnebre con crisantemos blancos, claveles rojos, palmas y follaje verde con listón personalizado. Combinación clásica de rojo y blanco que expresa amor y respeto eterno.",
                image: "assets/foto157.webp",
                categories: ["funebre", "precio-bajo"],
                hidden: true
            },
            {
                id: 158,
                name: "Cubre Caja Amarillo",
                price: 126000,
                description: "Cubre caja fúnebre con crisantemos amarillos, pompones blancos y follaje verde con listón personalizado. Un arreglo cálido y luminoso que transmite esperanza y recuerdos alegres.",
                image: "assets/foto158.webp",
                categories: ["funebre", "precio-bajo"],
                hidden: true
            },
            {
                id: 159,
                name: "Cruz Fúnebre con Rosas Rojas",
                price: 290000,
                description: "Imponente cruz fúnebre en trípode elaborada con pompones blancos, rosas rojas, gypsophila, eucalipto y follaje verde con lazo blanco. Símbolo de fe y amor eterno. Un tributo solemne y espiritual.",
                image: "assets/foto159.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 160,
                name: "Corona Corazón Rojo y Blanco",
                price: 294000,
                description: "Corona fúnebre en forma de corazón con rosas rojas, pompones blancos, gypsophila y lazo rojo decorativo en trípode. Un símbolo de amor eterno que honra la memoria con pasión y ternura.",
                image: "assets/foto160.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 161,
                name: "Corona Fúnebre de Rosas Rojas",
                price: 235000,
                description: "Corona fúnebre en trípode con rosas rojas, gypsophila y abundante follaje verde natural. Diseño orgánico y elegante que combina la pasión de las rosas con la frescura del verde. Un tributo único y distinguido.",
                image: "assets/foto161.webp",
                categories: ["funebre", "precio-medio"],
                hidden: true
            },
            {
                id: 162,
                name: "Trípode Fúnebre Surtido Blanco",
                price: 279000,
                description: "Elegante trípode fúnebre con hortensias blancas, rosas blancas, lirios, cartuchos, snapdragons y variedad de flores blancas premium con abundante follaje verde. Un homenaje distinguido y sofisticado.",
                image: "assets/foto162.webp",
                categories: ["funebre", "premium", "precio-medio"],
                hidden: true
            },
            {
                id: 163,
                name: "Bouquet 9 Tulipanes Eternos Amor",
                price: 149000,
                description: "Hermoso bouquet de 9 tulipanes eternos en tonos rosados y amarillos con letrero 'Amor', envuelto en papel coreano rosa con estampado de rosas. Incluye tarjeta personalizada. Un regalo duradero y romántico que nunca se marchita.",
                image: "assets/foto163.webp",
                categories: ["rosas", "tulipanes", "coreano", "precio-bajo"]
            },
            {
                id: 164,
                name: "Bouquet 16 Tulipanes Eternos Multicolor",
                price: 259000,
                description: "Espectacular bouquet de 16 tulipanes eternos en colores variados: rosados, amarillos, naranjas, morados, rojos, blancos y verdes. Envuelto en papel coreano rosa con lazo. Incluye tarjeta personalizada. Un arcoíris de tulipanes que dura para siempre.",
                image: "assets/foto164.webp",
                categories: ["tulipanes", "premium", "coreano", "precio-medio"]
            },
            {
                id: 165,
                name: "Bouquet 5 Tulipanes Naturales Amarillos",
                price: 257000,
                description: "Elegante bouquet de 5 tulipanes naturales amarillos con gypsophila (nubes), envuelto en papel coreano rosa con detalles dorados de corazones. Incluye tarjeta personalizada. La frescura y belleza de los tulipanes naturales en su máxima expresión.",
                image: "assets/foto165.webp",
                categories: ["tulipanes", "coreano", "precio-alto"],
                hidden: true
            },
            {
                id: 166,
                name: "Mini Bouquet 3 Tulipanes Eternos",
                price: 60000,
                description: "Encantador mini bouquet de 3 tulipanes eternos amarillos envueltos en papel negro con estampado dorado de corazones y la palabra 'Love'. Lazo amarillo decorativo. Detalle económico, elegante y duradero perfecto para sorprender.",
                image: "assets/foto166.webp",
                categories: ["tulipanes", "bouquets", "precio-bajo"]
            },
            {
                id: 167,
                name: "Bouquet 9 Tulipanes Eternos Blancos",
                price: 153000,
                description: "Delicado bouquet de 9 tulipanes eternos blancos puros envueltos en papel coreano rosa con estampado de rosas y lazo blanco. Elegancia y pureza en un arreglo que perdura en el tiempo. Perfecto para expresar amor sincero.",
                image: "assets/foto167.webp",
                categories: ["rosas", "tulipanes", "coreano", "precio-bajo"]
            },
            {
                id: 168,
                name: "Tulipanes Naturales con Clavel Rosado",
                price: 274000,
                description: "Bouquet sofisticado de 5 tulipanes naturales blancos combinados con abundantes claveles rosados, envuelto en papel coreano rosa con lazo. Mezcla delicada de texturas y tonos que transmite ternura y distinción.",
                image: "assets/foto168.webp",
                categories: ["tulipanes", "bouquets", "precio-medio"]
            },
            {
                id: 169,
                name: "Bouquet 10 Tulipanes Naturales Lila y Blanco",
                price: 321000,
                description: "Impresionante bouquet de 10 tulipanes naturales en tonos lila y blanco, envuelto en papel blanco con diseño exclusivo de la marca Flore y lazo lila. Frescura y elegancia premium en cada pétalo. Un regalo inolvidable.",
                image: "assets/foto169.webp",
                categories: ["tulipanes", "premium", "precio-alto"]
            },
            {
                id: 170,
                name: "Tulipanes con Rosas y Hortensia",
                price: 290000,
                description: "Exquisito bouquet de 5 tulipanes rosados combinados con rosas rosadas y hortensia azul, envuelto en papel coreano lila. Una combinación única de colores pastel que transmite romanticismo y sofisticación. Arreglo premium para ocasiones especiales.",
                image: "assets/foto170.webp",
                categories: ["rosas", "tulipanes", "bouquets", "premium", "precio-medio"]
            },
                        {
                id: 171,
                name: "Gran Bouquet Tulipanes y Flores Premium",
                price: 594000,
                description: "Majestuoso bouquet de 8 tulipanes eternos combinados con gerberas, rosas en tonos rosa, clavel rosado y abundante follaje. Envuelto en papel coreano rosa premium. El arreglo más completo y espectacular con tulipanes. Un regalo que deja sin palabras.",
                image: "assets/foto171.webp",
                categories: ["rosas", "tulipanes", "gerberas", "premium", "precio-alto"]
            },
            {
                id: 172,
                name: "Tulipanes con Rosas Rojas",
                price: 219000,
                description: "Bouquet romántico de 3 tulipanes rojos combinados con rosas rojas, follaje verde y tarjeta personalizada. Envuelto en papel coreano rosa con lazo rojo. La pasión de las rosas y la elegancia de los tulipanes en un solo arreglo.",
                image: "assets/foto172.webp",
                categories: ["rosas", "tulipanes", "bouquets", "precio-bajo"],
                hidden: true
            },
                        {
                id: 173,
                name: "Bouquet Tulipanes y Gerberas Rosadas",
                price: 217000,
                description: "Bouquet encantador de 2 tulipanes con gerberas y flores surtidas en tonalidades rosadas. Envuelto en papel coreano rosa y dorado con lazo rojo. Una explosión de color en tonos rosa que transmite alegría y cariño.",
                image: "assets/foto173.webp",
                categories: ["tulipanes", "gerberas", "bouquets", "precio-medio"]
            },
                        {
                id: 174,
                name: "Bouquet Tulipanes, Lirios y Gerberas",
                price: 235000,
                description: "Bouquet mixto espectacular de 2 tulipanes con 1 vara de lirios, gerberas, rosas y flores surtidas en tonos rosa. Envuelto en papel coreano rosa con lazo. Incluye tarjeta personalizada. Variedad floral premium en tonos cálidos.",
                image: "assets/foto174.webp",
                categories: ["rosas", "tulipanes", "lirios", "gerberas", "bouquets", "precio-medio"]
            },
            {
                id: 175,
                name: "Lirio con Rosas Rosadas y Fucsia",
                price: 125000,
                description: "Bouquet elegante con 1 vara de lirio rosado combinada con rosas en tonos rosados y fucsia. Envuelto en papel coreano rosa y dorado. Incluye tarjeta personalizada. Aroma exquisito y colores vibrantes en un arreglo compacto y sofisticado.",
                image: "assets/foto175.webp",
                categories: ["rosas", "lirios", "bouquets", "precio-bajo"]
            },
                        {
                id: 176,
                name: "Gran Bouquet de Lirios y Flores Surtidas",
                price: 344000,
                description: "Impresionante bouquet de 5 lirios combinados con gerberas y flores surtidas en tonos rosa. Envuelto en papel coreano rosa. Un arreglo grande, fragante y espectacular que llena cualquier espacio de color y aroma. Regalo premium inolvidable.",
                image: "assets/foto176.webp",
                categories: ["lirios", "gerberas", "premium", "precio-alto"]
            },
            {
                id: 177,
                name: "Bouquet 2 Varas de Lirio Surtido Rosa",
                price: 123000,
                description: "Bouquet fresco con 2 varas de lirio combinadas con flores surtidas en tono rosa, envuelto en papel coreano rosa y dorado con lazo fucsia. Incluye tarjeta personalizada. Aroma delicioso y colores vibrantes a un precio accesible.",
                image: "assets/foto177.webp",
                categories: ["lirios", "bouquets", "precio-bajo"]
            },
                        {
                id: 178,
                name: "Lirios con Clavel, Gerberas y Follaje",
                price: 156000,
                description: "Bouquet mixto de 2 varas de lirios rosados con clavel rosado, gerberas fucsia, gypsophila y abundante follaje verde. Envuelto en papel coreano rosa con lazo rosa. Variedad de texturas y colores en un arreglo fresco y aromático.",
                image: "assets/foto178.webp",
                categories: ["lirios", "gerberas", "bouquets", "precio-medio"]
            },
            {
                id: 179,
                name: "Lirios con Clavel Rosado",
                price: 115000,
                description: "Bouquet delicado de 2 lirios rosados combinados con clavel rosado, envuelto en papel coreano rosa y mármol dorado con lazo rosa. Un arreglo fragante y romántico a un precio accesible. Perfecto para detalles espontáneos llenos de aroma.",
                image: "assets/foto179.webp",
                categories: ["lirios", "bouquets", "precio-bajo"]
            },
            {
                id: 180,
                name: "Bouquet 3 Varas de Lirios y Rosas",
                price: 138000,
                description: "Elegante bouquet de 3 varas de lirios blancos y rosados con rosas rosadas y flores surtidas en tonos rosados. Envuelto en papel coreano rosa. Combinación aromática y delicada que transmite amor y dulzura con estilo.",
                image: "assets/foto180.webp",
                categories: ["rosas", "lirios", "bouquets", "precio-bajo"]
            },
            {
                id: 181,
                name: "Gran Bouquet 8 Lirios y 40 Rosas con Listón",
                price: 429000,
                description: "Espectacular bouquet de 8 varas de lirios rosados con 40 rosas en tonos rosa y blanco, listón personalizado '¿Quieres ser mi novia?'. Envuelto en papel coreano rosa con margaritas. El arreglo más impactante para propuestas y declaraciones de amor.",
                image: "assets/foto181.webp",
                categories: ["rosas", "lirios", "premium", "precio-alto"]
            },
            {
                id: 182,
                name: "Bouquet 24 Rosas y 5 Lirios con Listón",
                price: 305000,
                description: "Majestuoso bouquet de 24 rosas en tonos rosados y fucsia con 5 lirios rosados y listón personalizado '¿Quieres ser mi san valentín?'. Envuelto en papel con mariposas. Arreglo romántico perfecto para declaraciones de amor y ocasiones inolvidables.",
                image: "assets/foto182.webp",
                categories: ["rosas", "lirios", "premium", "precio-medio"]
            },
            {
                id: 183,
                name: "Lirios y Girasoles con Globo Cumpleaños",
                price: 219000,
                description: "Espectacular arreglo de 4 varas de lirios blancos con 2 girasoles, rosas mini rosadas y flores surtidas, envuelto en papel coreano rosa y dorado. Incluye globo corazón personalizado 'Feliz Cumpleaños' y tarjeta. El regalo perfecto para celebrar.",
                image: "assets/foto183.webp",
                categories: ["rosas", "lirios", "girasoles", "bouquets", "precio-medio", "cumpleanos"],
                hidden: true
            },
            {
                id: 184,
                name: "Gran Bouquet 10 Lirios y Clavel Rosado",
                price: 344000,
                description: "Impresionante bouquet de 10 lirios en tonos blancos, amarillos y rosados combinados con claveles rojos y rosados, gypsophila y abundante follaje. Envuelto en papel coreano rosa y dorado con lazo rosa. Un arreglo majestuoso y fragante.",
                image: "assets/foto184.webp",
                categories: ["lirios", "premium", "precio-alto"]
            },
            {
                id: 185,
                name: "Bouquet Lirios y Clavel Surtido",
                price: 131000,
                description: "Bouquet fresco de 2 varas de lirios blancos con claveles rosados y fucsia, alstroemerias y flores surtidas. Envuelto en papel coreano rosa y dorado con lazo rosa. Incluye tarjeta personalizada. Variedad floral a un precio accesible.",
                image: "assets/foto185.webp",
                categories: ["lirios", "bouquets", "precio-bajo"]
            },
            {
                id: 186,
                name: "Caja Lirios y Rosas con Globo Aniversario",
                price: 228000,
                description: "Elegante caja rosa con 6 varas de lirios rosados, rosas rosadas, 4 Ferrero Rocher, gypsophila y follaje verde. Coronada con globo burbuja personalizado 'Feliz Aniversario'. Un regalo romántico y completo para celebrar el amor.",
                image: "assets/foto186.webp",
                categories: ["rosas", "lirios", "cajas", "chocolates", "precio-medio"]
            },
                        {
                id: 187,
                name: "Bouquet Lirios, Gerberas y Ferrero",
                price: 196000,
                description: "Bouquet colorido de 2 varas de lirios rosados con gerberas fucsia, claveles, gladiolos, flores moradas y 3 Ferrero Rocher. Envuelto en papel rosa y dorado con lazo rosa. Incluye tarjeta personalizada. Flores y chocolates en un solo detalle.",
                image: "assets/foto187.webp",
                categories: ["lirios", "gerberas", "chocolates", "bouquets", "precio-medio"]
            },
                        {
                id: 188,
                name: "Bouquet Graduación Lirios y Gerberas",
                price: 156000,
                description: "Bouquet especial de graduación con 2 varas de lirios, gerbera, claveles, alstroemerias y flores surtidas en tonos rosa. Incluye birrete decorativo. Envuelto en papel coreano rosa con lazo. El detalle ideal para celebrar logros académicos.",
                image: "assets/foto188.webp",
                categories: ["lirios", "gerberas", "bouquets", "precio-bajo", "graduacion"]
            },
            {
                id: 189,
                name: "Bouquet Lirios y Rosas con Peluche Stitch Graduado",
                price: 274000,
                description: "Bouquet encantador de 2 varas de lirios blancos con rosas rosadas, gypsophila, eucalipto y follaje verde. Incluye peluche Stitch con birrete de graduación. Envuelto en papel coreano rosa. Regalo tierno y especial para graduaciones.",
                image: "assets/foto189.webp",
                categories: ["rosas", "lirios", "bouquets", "premium", "precio-medio", "graduacion"]
            },
                        {
                id: 190,
                name: "Gran Bouquet Lirios Premium con Peluche Snoopy",
                price: 360000,
                description: "Majestuoso bouquet de 4 varas de lirios blancos con gerberas, claveles, rosas y flores surtidas en tonos rosa. Incluye peluche Snoopy con lazo rosa. Envuelto en papel coreano rosa. El regalo más completo y tierno para sorprender.",
                image: "assets/foto190.webp",
                categories: ["rosas", "lirios", "gerberas", "premium", "precio-alto"]
            },
            {
                id: 191,
                name: "Mini Bouquet Lirios con Globo Cumpleaños",
                price: 103000,
                description: "Delicado mini bouquet de 2 lirios blancos con clavel rosado, envuelto en papel coreano rosa con lazo. Incluye globo metalizado 'Feliz Cumpleaños' y tarjeta personalizada. Un detalle dulce y accesible para celebrar con cariño.",
                image: "assets/foto191.webp",
                categories: ["lirios", "bouquets", "precio-bajo", "cumpleanos"]
            },
            {
                id: 192,
                name: "Encanto Primaveral",
                price: 272000,
                description: "Hermoso bouquet mixto con rosas rosadas, tulipanes naranjas y amarillos, lirio rosado, rosa blanca, mini rosas y bayas rojas decorativas. Envuelto en papel coreano rosa con lazo. Incluye tarjeta personalizada. Combinación fresca y vibrante que transmite alegría y romanticismo.",
                image: "assets/foto192.webp",
                categories: ["rosas", "bouquets", "tulipanes", "lirios", "coreano", "precio-medio"]
            },
            {
                id: 193,
                name: "Mini Bouquet Tulipanes y Claveles",
                price: 124000,
                description: "Delicado mini bouquet con 2 tulipanes rosados acompañados de mini claveles blancos con detalles burdeos y eucalipto fresco. Envuelto en elegante papel crema con lazo blanco. Un detalle sencillo, fresco y romántico perfecto para sorpresas espontáneas.",
                image: "assets/foto193.webp",
                categories: ["tulipanes", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 194,
                name: "Romance en Tonos Pastel",
                price: 303000,
                description: "Exquisito bouquet premium con rosas en tono durazno y salmón, tulipanes en tonos vino y blancos, hortensia lila, claveles rosados y abundante follaje verde. Envuelto en papel coreano rosa con tarjeta personalizada. Una combinación sofisticada de texturas y tonos pastel ideal para ocasiones especiales.",
                image: "assets/foto194.webp",
                categories: ["rosas", "bouquets", "tulipanes", "premium", "precio-medio"]
            },
            {
                id: 195,
                name: "Primavera de Mamá",
                price: 180000,
                image: "assets/madres/ramo1.webp",
                description: "Hermosa canasta tipo garden con rosas rosadas, clavellinas fucsia, nubes delicadas y abundante follaje verde. Una explosión de color y frescura ideal para celebrar a mamá en su día. Presentación elegante con lazo rosa.",
                categories: ["dia-madres", "rosas", "canastas", "precio-medio"]
            },
            /* OCULTO - Referencia 196
            {
                id: 196,
                name: "Dulzura Silvestre",
                price: 110000,
                image: "assets/madres/ramo2.webp",
                description: "Base encartonada especial para mamá con rosas, claveles y lirios blancos, girasol mini . Presentación única y sofisticada con detalles florales variados. Un arreglo fresco y delicado para sorprender a mamá con la belleza de la primavera.",
                categories: ["dia-madres", "rosas", "cajas", "precio-bajo"]
            },
            */
            {
                id: 197,
                name: "Amor Infinito de Mamá",
                price: 141000,
                image: "assets/madres/ramo3.webp",
                description: "Impresionante jarrón con 20 rosas rojas frescas y lazo blanco. Un clásico atemporal que expresa amor profundo e infinito. El regalo perfecto para demostrarle a mamá cuánto la quieres en su día especial.",
                categories: ["dia-madres", "rosas", "precio-medio"]
            },
            {
                id: 198,
                name: "Esencia de Mamá",
                price: 191000,
                image: "assets/madres/ramo4.webp",
                description: "Elegante planta de orquídea Phalaenopsis fucsia envuelta en papel rosa y dorado con lazo. Una planta duradera y sofisticada que simboliza amor y admiración. El regalo perfecto para una madre que aprecia la elegancia.",
                categories: ["dia-madres", "premium", "precio-medio"]
            },
                        {
                id: 199,
                name: "Suspiro de Mamá",
                price: 70000,
                image: "assets/madres/ramo5.webp",
                description: "Delicado bouquet con gerbera, pompón, 2 rosas, astromelia y follaje verde. Envuelto en papel crema con lazo rosa. Fresco, colorido y lleno de vida, como el jardín de mamá. Un detalle tierno y accesible.",
                categories: ["dia-madres", "gerberas", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 200,
                name: "Lo Merece Mamá",
                price: 196000,
                image: "assets/madres/ramo6.webp",
                description: "Encantador bouquet de 4 tulipanes en tonos naranjas y amarillos envueltos en papel kraft y tissue con lazo verde agua. Elegante, delicado y lleno de significado. Porque mamá merece lo más bonito.",
                categories: ["dia-madres", "tulipanes", "bouquets", "precio-medio"]
            },
            {
                id: 201,
                name: "Sol de Mamá",
                price: 146000,
                image: "assets/madres/ramo7.webp",
                description: "Espectacular bouquet de girasoles acompañados de clavellinas rosadas y fucsia, envuelto en papel rosa estampado con margaritas. Un regalo alegre y luminoso que iluminará el día de mamá como un rayo de sol.",
                categories: ["dia-madres", "girasoles", "bouquets", "precio-medio"],
                hidden: true
            },
            {
                id: 202,
                name: "Abrazo de Flores",
                price: 174000,
                image: "assets/madres/ramo8.webp",
                description: "Lujoso bouquet de 20 rosas rosadas con clavellinas fucsia y eucalipto, envuelto en papel rosa con lazo. Incluye 1 caja de chocolates. Un abrazo floral completo para envolver a mamá de cariño y dulzura.",
                categories: ["dia-madres", "rosas", "chocolates", "bouquets", "precio-medio"]
            },
            {
                id: 203,
                name: "Rayito de Amor",
                price: 73000,
                image: "assets/madres/ramo9.webp",
                description: "Bouquet de 3 girasoles grandes con follaje verde envuelto en cartulina negra con lazo amarillo. Incluye 1 caja de almendras. Un detalle cálido, luminoso y delicioso para alegrar el día de mamá.",
                categories: ["dia-madres", "girasoles", "chocolates", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 204,
                name: "Suspiro de Rosas",
                price: 124000,
                image: "assets/madres/ramo10.webp",
                description: "Romántico bouquet de 10 rosas, entre rojas y rosadas, con eucalipto fresco envuelto en papel rosa con lazo. La combinación perfecta de pasión y ternura para arrancarle un suspiro a mamá.",
                categories: ["dia-madres", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 205,
                name: "El Reflejo del Amor Más Puro",
                price: 288000,
                image: "assets/madres/ramo11.webp",
                description: "Espectacular arreglo de rosas rojas en papel coreano con espejo central grabado 'Eres Hermosa'. Diseño único y artístico que combina las flores con un mensaje de amor. El detalle más original para sorprender a quien amas.",
                categories: ["amor-amistad", "dia-madres", "rosas", "premium", "precio-alto"]
            },
            {
                id: 206,
                name: "Aura Materna",
                price: 186000,
                image: "assets/madres/ramo12.webp",
                description: "Delicado bouquet de rosas rosadas y lirios blancos con abundante follaje verde, envuelto en papel rosa con lazo blanco. Una combinación clásica que transmite el aura de pureza y cariño maternal.",
                categories: ["dia-madres", "rosas", "lirios", "bouquets", "precio-medio"]
            },
            {
                id: 207,
                name: "Moments with Mom",
                price: 214000,
                image: "assets/madres/ramo13.webp",
                description: "Elegante arreglo con rosas rojas, claveles rosados y abundante follaje verde en base cilíndrica blanca. Coronado con globo burbuja personalizado 'MOM' en letras doradas. El arreglo más especial para crear momentos inolvidables con mamá.",
                categories: ["dia-madres", "rosas", "cajas", "precio-medio"]
            },
            {
                id: 208,
                name: "Eterno Amor Rojo",
                price: 110000,
                image: "assets/foto195.webp",
                description: "Hermoso bouquet de 12 rosas rojas frescas con follaje, envuelto en cartulina con tarjeta personalizada y lazo. Un clásico romántico que expresa amor profundo y pasión. Perfecto para aniversarios, amor y amistad o para conquistar.",
                categories: ["amor-amistad", "rosas", "bouquets", "premium", "precio-bajo"]
            },
            {
                id: 209,
                name: "Canasta Jardín de Frutas y Flores",
                price: 195000,
                image: "assets/foto196.webp",
                description: "Espectacular canasta de mimbre con arreglo abundante de rosas fucsia, lirios rosados, claveles, gypsophila, follaje verde y selección premium de frutas frescas (peras, uvas y mango). Combinación gourmet de flores y frutas con lazo rosa. Ideal para cumpleaños, agradecimientos o detalles especiales.",
                categories: ["rosas", "lirios", "canastas", "frutas", "premium", "precio-medio", "cumpleanos"]
            },
            {
                id: 210,
                name: "Esplendor Premium Flore",
                price: 323000,
                image: "assets/foto197.webp",
                description: "Espectacular arreglo premium en exclusiva caja negra con sello Flore que combina orquídeas phalaenopsis fucsia, girasol, gerberas naranjas, rosas en tonos lila, fucsia y rosa, claveles, boca de dragón y aster morado con abundante follaje verde. Incluye tarjeta personalizada con mensaje especial. Una obra floral imponente y multicolor para ocasiones realmente especiales.",
                categories: ["rosas", "girasoles", "gerberas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 212,
                name: "Base Papá Corona Trío",
                price: 158000,
                image: "assets/foto199.webp",
                description: "Base negra con 3 coronitas Corona Extra decoradas con bigotes, rosas azules y gypsophila blanca. Diseño especial para Día del Padre que combina cerveza, flores y estilo. Regalo único y memorable para celebrar a papá.",
                categories: ["dia-padres", "rosas", "cajas", "precio-medio"]
            },
            {
                id: 213,
                name: "Recuerdos para Papá",
                price: 110000,
                image: "assets/foto200.webp",
                description: "Ramo de 5 rosas azules con fotos familiares personalizadas, gypsophila y lazo 'Feliz Día del Padre'. Un regalo emotivo que combina flores y recuerdos para hacer sentir único a papá. Edición especial Día del Padre.",
                categories: ["dia-padres", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 214,
                name: "Caja Cervecera Eterna",
                price: 110000,
                image: "assets/foto201.webp",
                description: "Caja con 3 coronitas Corona Extra, 3 rosas eternas azules con lazos y tarjeta 'Feliz Día del Padre'. Diseño compacto y elegante con la combinación perfecta de cerveza y flores que no se marchitan. Regalo especial Día del Padre.",
                categories: ["dia-padres", "rosas-eternas", "cajas", "precio-bajo"]
            },
            {
                id: 215,
                name: "Bouquet Papá Eterno",
                price: 170000,
                image: "assets/foto202.webp",
                description: "Elegante ramo de 12 rosas eternas en tonos azul y negro envuelto en papel negro con lazo 'Feliz Día Papá'. Diseño moderno y sofisticado que perdura como tu amor. Regalo especial Día del Padre.",
                categories: ["dia-padres", "rosas-eternas", "bouquets", "precio-medio"]
            },
            {
                id: 216,
                name: "Base Maderada Ferrero & Corona",
                price: 120000,
                image: "assets/foto203.webp",
                description: "Base de madera con 2 coronitas Corona Extra, 4 chocolates Ferrero Rocher y rosas azules con lazo. Combinación rústica y deliciosa de cerveza, chocolates y flores. Regalo perfecto Día del Padre.",
                categories: ["dia-padres", "cajas", "chocolates", "rosas", "precio-bajo"]
            },
            {
                id: 217,
                name: "Mini Ramito Para Papá",
                price: 86000,
                image: "assets/foto204.webp",
                description: "Mini ramito con 1 coronita Corona Extra, 2 chocolates Ferrero Rocher y 3 rosas eternas azules envuelto en papel blanco con detalles dorados y lazo azul. Detalle compacto y especial para papá. Regalo Día del Padre.",
                categories: ["dia-padres", "rosas-eternas", "chocolates", "bouquets", "precio-bajo"]
            },
            {
                id: 218,
                name: "Set Cervecero Personalizado Papá",
                price: 63000,
                images: ["assets/foto205_1.webp", "assets/foto205_2.webp", "assets/foto205_3.webp", "assets/foto205_4.webp"],
                description: "Caja regalo con jarra de cerveza esmerilada, llavero y bolígrafo a juego, todos personalizados con frases especiales para papá. Disponible en 4 diseños únicos: cervecero, príncipe azul, mejor papá del mundo y gracias por estar.",
                categories: ["dia-padres", "personalizados", "precio-bajo"]
            },
            {
                id: 219,
                name: "Set Mug Personalizado Papá",
                price: 56000,
                images: ["assets/foto206_1.webp", "assets/foto206_2.webp", "assets/foto206_3.webp"],
                description: "Caja regalo con mug de cerámica, llavero y bolígrafo a juego, todos personalizados con mensajes emotivos para papá. Disponible en 3 diseños: bendición de Dios, monumento a papá y príncipe azul.",
                categories: ["dia-padres", "personalizados", "precio-bajo"]
            },
            {
                id: 220,
                name: "Termo Aluminio Papá Edición #10",
                price: 45000,
                image: "assets/foto207.webp",
                description: "Termo de aluminio personalizado con diseño futbolero edición #10 presentado en caja regalo con lazo dorado y tarjeta 'Feliz Día del Padre'. Detalle ideal para el papá hincha que ama el fútbol.",
                categories: ["dia-padres", "personalizados", "precio-bajo"]
            },
            {
                id: 221,
                name: "Set Deportivo Papá Sos Mi 10",
                price: 65000,
                images: ["assets/foto208_1.webp", "assets/foto208_2.webp"],
                description: "Set deportivo con morral tipo tula y termo de aluminio a juego, ambos con diseño futbolero 'Papá sos mi 10'. Regalo perfecto para el papá deportista que vive el fútbol con su hijo.",
                categories: ["dia-padres", "personalizados", "precio-bajo"]
            },
            {
                id: 222,
                name: "Set Cervecero Premium con Destapador",
                price: 68000,
                images: ["assets/foto209_1.webp", "assets/foto209_2.webp"],
                description: "Caja regalo con jarra de cerveza esmerilada, destapador en forma de botella y llavero personalizados con diseños para el mejor papá del mundo. Disponible en 2 estilos: clásico azul y papá cervecero.",
                categories: ["dia-padres", "personalizados", "precio-bajo"]
            },
            {
                id: 223,
                name: "Caja Festiva Papá Globos Azules",
                price: 185000,
                image: "assets/foto210.webp",
                description: "Caja decorada con arco de globos azules y plateados con bigotes, postre, bonyurt, Ferrero x3, bebida caliente, 3 dulces variados y 3 toppers con frutos secos. Regalo completo y festivo para celebrar a papá con dulzura y estilo.",
                categories: ["dia-padres", "cajas", "chocolates", "precio-medio"]
            },
            {
                id: 224,
                name: "Caja Desayuno Padre Monumento",
                price: 108000,
                image: "assets/foto211.webp",
                description: "Caja decorada 'Feliz día del Padre' con rollitos de jamón y queso, pocillo personalizado 'Papá Monumento', galletas, jugo en caja, papitas y sándwich. Un desayuno completo lleno de sabor y cariño para papá.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 225,
                name: "Caja Tricolor Desayuno Papá",
                price: 106000,
                image: "assets/foto212.webp",
                description: "Caja decorada 'Feliz día del Padre' con detalles tricolores: porción de fruta, rollitos de jamón y queso, bonyurt, coronita Corona Extra, galletas y sándwich. Desayuno colombiano completo para sorprender a papá.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 226,
                name: "Caja Premium Padre Chocolates",
                price: 108000,
                image: "assets/foto213.webp",
                description: "Caja gris elegante 'Feliz día del padre' con rollito de jamón y queso, empanaditas, sándwich, coronita y 2 cajas de chocolates con frase especial. Detalle gourmet y emotivo para el día más esperado.",
                categories: ["dia-padres", "cajas", "chocolates", "precio-bajo"]
            },
            {
                id: 227,
                name: "Bandeja Papá Cervecera con Snacks",
                price: 113000,
                image: "assets/foto214.webp",
                description: "Bandeja decorada con 2 coronitas Corona Extra, jugo HIT, sándwich, nuggets, galletas, maní y papas fritas con lazo azul plateado. Una experiencia completa de snacks y cerveza para disfrutar con papá.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 228,
                name: "Caja Gorra NY Padre Premium",
                price: 152000,
                image: "assets/foto215.webp",
                description: "Caja blanca elegante con lazo café 'Feliz día del padre' que contiene gorra NY negra, 6 chocolates Ferrero Rocher y 1 coronita Corona Extra. Regalo sofisticado para el papá con estilo.",
                categories: ["dia-padres", "cajas", "chocolates", "precio-medio"]
            },
            {
                id: 229,
                name: "Base Globos Premium Papá",
                price: 168000,
                image: "assets/foto216.webp",
                description: "Base decorada con globos negros y plateados con porción de fruta, nuggets, sándwich, bebida caliente, 3 dulces variados y fotos personalizadas. Detalle premium para hacer del Día del Padre un momento inolvidable.",
                categories: ["dia-padres", "cajas", "premium", "precio-medio"]
            },
            {
                id: 230,
                name: "Caja Gracias Papá Reloj",
                price: 118000,
                image: "assets/foto217.webp",
                description: "Caja decorada 'GRACIAS PAPÁ' con papitas, pocillo personalizado, 4 chocolates Ferrero Rocher, reloj y 1 paquete de dulces. Un regalo útil y dulce para honrar al mejor papá.",
                categories: ["dia-padres", "cajas", "chocolates", "precio-bajo"]
            },
            {
                id: 231,
                name: "Caja Gracias Papá Tolima",
                price: 118000,
                image: "assets/foto218.webp",
                description: "Caja 'GRACIAS PAPÁ' con 2 coronitas Corona Extra, pocillo 'Feliz día', lámpara con escudo del Deportes Tolima y caja decorada. Regalo especial para el papá hincha pijao.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 232,
                name: "Caja Snack Papá Globo",
                price: 82000,
                image: "assets/foto219.webp",
                description: "Caja decorada con globo personalizado 'Feliz Día del Padre', sándwich, bebida caliente, bebida fría, galletas y maní. Una opción económica y completa para consentir a papá.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 233,
                name: "Caja Desayuno Lazo Azul Papá",
                price: 94000,
                image: "assets/foto220.webp",
                description: "Caja blanca decorada con lazo azul 'Feliz día del padre' que contiene sándwich, jugo, porción de fruta, bonyurt y galletas. Desayuno fresco y balanceado para empezar el día celebrando a papá.",
                categories: ["dia-padres", "cajas", "precio-bajo"]
            },
            {
                id: 211,
                name: "Reina de mi Corazón",
                price: 475000,
                image: "assets/foto198.webp",
                description: "Espectacular ramo buchón premium con domo central de aproximadamente 60 rosas rojas frescas coronado por una elegante tiara plateada y banda personalizada 'Feliz Cumpleaños Mi persona favorita' con letras doradas. Rodeado por un majestuoso anillo de girasoles frescos con delicados toques de gypsophila. Envuelto en lujoso papel negro con puntos dorados en presentación tipo estrella de capas. El regalo más imponente y romántico para coronar a esa persona especial en su día de cumpleaños.",
                categories: ["rosas", "girasoles", "bouquets", "premium", "precio-alto", "cumpleanos"]
            },
            {
                id: 234,
                name: "Ramo Rosado Feliz Cumpleaños",
                price: 150000,
                image: "assets/foto221.webp",
                description: "Romántico ramo en tonos rosados con lirios, rosas, gerberas y flores variadas, envuelto en papel rosa con globo metálico 'Feliz Cumpleaños' y tarjeta personalizada. Un detalle dulce y femenino para celebrar a alguien especial en su día.",
                categories: ["cumpleanos", "bouquets", "precio-medio"]
            },
            {
                id: 235,
                name: "Burbuja Stitch con Girasoles",
                price: 350000,
                image: "assets/foto222.webp",
                description: "Espectacular caja con burbuja de globos amarillos y blancos coronada por un tierno peluche de Stitch, sobre una base de girasoles, rosas amarillas y lirios blancos. Un regalo premium y festivo para sorprender en grande en un cumpleaños.",
                categories: ["cumpleanos", "cajas", "girasoles", "premium", "precio-alto"]
            },
            {
                id: 236,
                name: "Caja Rosas Rojas Ferrero con Globo",
                price: 200000,
                image: "assets/foto223.webp",
                description: "Elegante caja rosa Flore con rosas rojas frescas, chocolates Ferrero Rocher y globo burbuja personalizado 'Feliz Cumpleaños'. La combinación perfecta de romance y dulzura para una celebración inolvidable.",
                categories: ["cumpleanos", "cajas", "rosas", "chocolates", "precio-medio"]
            },
            {
                id: 237,
                name: "Caja Cumpleaños Globos Personalizada",
                price: 213000,
                image: "assets/foto224.webp",
                description: "Caja decorativa con arreglo de flores variadas en tonos pastel, globos rosa y dorado, y globo burbuja personalizado 'Feliz Cumpleaños Te Amamos'. Un detalle alegre y personalizado para festejar a quien más quieres.",
                categories: ["cumpleanos", "cajas", "precio-medio"]
            },
            {
                id: 238,
                name: "Caja Girasoles y Rosas Mariposas",
                price: 223000,
                image: "assets/foto225.webp",
                description: "Frondosa caja con girasoles, rosas rosadas, lirios, claveles y follaje verde, coronada con un globo de mariposas. Un arreglo abundante y primaveral, ideal para llenar de color el cumpleaños de alguien especial.",
                categories: ["cumpleanos", "cajas", "girasoles", "precio-medio"]
            },
            {
                id: 239,
                name: "Gran Bouquet 60 Rosas con Lirios y Astromelias",
                price: 350000,
                image: "assets/foto226.webp",
                description: "Espectacular bouquet de 60 rosas combinadas entre blanca y rosada, 3 lirios abiertos y 3 lirios cerrados, clavel, astromelias, solidago y boca de dragón. Un arreglo premium, frondoso y aromático, ideal para sorprender en las ocasiones más especiales.",
                categories: ["rosas", "lirios", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 240,
                name: "Caja Alargada Negra 15 Rosas Rojas",
                price: 200000,
                image: "assets/foto227.webp",
                description: "Elegante caja alargada negra con lazo rojo y sello dorado Flore, presentando 15 rosas rojas frescas dispuestas en columna sobre papel blanco, decorada con una delicada mariposa dorada y tarjeta personalizada. Un detalle sobrio, romántico y sofisticado, ideal para declarar tu amor en aniversarios y fechas especiales.",
                categories: ["rosas", "cajas", "precio-medio"]
            },
            {
                id: 241,
                name: "Sombrerera Premium Rosas Rojas y Rosadas",
                price: 370000,
                image: "assets/foto228.webp",
                description: "Frondosa sombrerera rosa con sello dorado, colmada de abundantes rosas rojas y rosadas combinadas con claveles rosados, en un diseño tipo cúpula lleno de volumen y romanticismo. Incluye tarjeta personalizada. Un arreglo premium y espectacular para sorprender en grande a quien más amas.",
                categories: ["rosas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 242,
                name: "Gran Ramo de Lirios, Rosas Rojas y Claveles",
                price: 400000,
                image: "assets/foto229.webp",
                description: "Imponente ramo de gran tamaño con lirios rosados y blancos abiertos, rosas rojas, mini rosas rosadas y claveles rosados, envuelto en papel rosa en forma de estrella. Un arreglo premium, abundante y aromático, perfecto para expresar admiración y amor en las ocasiones más importantes.",
                categories: ["rosas", "lirios", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 243,
                name: "Ramo Rosa Pastel de Gerberas y Rosas",
                price: 388000,
                image: "assets/foto230.webp",
                description: "Delicado ramo en tonos rosa pastel con gerberas rosadas y fucsias, rosas, claveles y toques de gypsophila, envuelto en papel rosa con lazo. Un arreglo tierno, romántico y elegante, ideal para cumpleaños, aniversarios o para consentir a una mujer especial.",
                categories: ["rosas", "gerberas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 244,
                name: "Ramo Primaveral de Lirios y Gerberas",
                price: 75000,
                image: "assets/foto231.webp",
                description: "Fresco y colorido ramo primaveral con lirios rosados, gerberas fucsias, pompones verdes, margaritas blancas, rosa roja y astromelias lila, envuelto en papel con estampado de corazones y lazo fucsia. Un detalle alegre y económico, perfecto para alegrar el día de alguien especial.",
                categories: ["lirios", "gerberas", "bouquets", "precio-bajo"]
            },
            {
                id: 245,
                name: "Gran Ramo Premium de Lirios y Rosas",
                price: 410000,
                image: "assets/foto232.webp",
                description: "Imponente ramo premium en tonos rosados con lirios abiertos, rosas, mini rosas y claveles, envuelto en papel con estampado de corazones y una cinta. Un arreglo grande, abundante y romántico, ideal para sorprender en grande a esa persona especial.",
                categories: ["rosas", "lirios", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 246,
                name: "Ramo Frondoso de Lirios y Rosas en Rosa",
                price: 390000,
                image: "assets/foto233.webp",
                description: "Frondoso ramo en tonos rosados con lirios, rosas, claveles y flores blancas, envuelto en papel rosa con una cinta. Un arreglo abundante, fresco y aromático, perfecto para expresar amor y admiración en las ocasiones más especiales.",
                categories: ["rosas", "lirios", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 247,
                name: "Canasta Primaveral de Gerberas y Rosas",
                price: 255000,
                image: "assets/foto234.webp",
                description: "Canasta de mimbre con gerberas rosadas, rosas, claveles y eucalipto, decorada con una cinta y tarjeta personalizada. Un arreglo tierno y colorido, ideal para alegrar el día de alguien especial.",
                categories: ["gerberas", "rosas", "canastas", "precio-alto"]
            },
            {
                id: 248,
                name: "Combo Peluche, Ferrero y Rosas Eternas",
                price: 215000,
                image: "assets/foto235.webp",
                description: "Adorable combo con peluche naranja de gatito con moño rojo, caja de chocolates Ferrero Rocher y sombrerera negra con rosas eternas rojas de satín con perlas y follaje verde, terminada con lazos rojos y tarjeta personalizada. Un regalo completo, tierno y duradero para enamorar en aniversarios, cumpleaños o para pedir perdón con estilo.",
                categories: ["rosas-eternas", "cajas", "chocolates", "precio-medio"],
                hidden: true
            },
            {
                id: 249,
                name: "Bouquet Rosas Eternas Lila con Corona",
                price: 295000,
                image: "assets/foto236.webp",
                description: "Espectacular bouquet de rosas eternas lila de satín con perlas, coronado con una corona dorada, mariposas metálicas y banda personalizada con tu mensaje, envuelto en papel blanco con detalles dorados e incluye tarjeta. Un regalo premium que nunca se marchita, ideal para relaciones a distancia, aniversarios y momentos que merecen recordarse para siempre.",
                categories: ["rosas-eternas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 250,
                name: "Bouquet Rosas Eternas Azules Mi Princesa",
                price: 188000,
                image: "assets/foto237.webp",
                description: "Elegante bouquet de rosas eternas azules de satín con perlas, decorado con mariposas doradas y banda personalizada 'Mi Princesa Hermosa', envuelto en papel azul con corazones y gran moño blanco. Un detalle original y duradero para sorprender a esa persona especial en cumpleaños, aniversarios o solo porque sí.",
                categories: ["rosas-eternas", "bouquets", "precio-medio"]
            },
            {
                id: 251,
                name: "Ramo de Grado con Ferrero y Birrete",
                price: 256000,
                image: "assets/foto318.webp",
                description: "Frondoso ramo de rosas rojas y rosadas con eucalipto y follaje verde, envuelto en papel rosa con encaje blanco y gran lazo. Incluye caja de 4 chocolates Ferrero Rocher, birrete de graduación negro con borla amarilla y tarjeta personalizada. El regalo perfecto para celebrar ese logro tan esperado con elegancia y dulzura.",
                categories: ["rosas", "bouquets", "chocolates", "graduacion", "precio-alto"]
            },
            {
                id: 252,
                name: "Ramo Gigante Primaveral Rosa y Lila",
                price: 750000,
                image: "assets/foto239.webp",
                description: "Imponente ramo XL en tonos rosa, fucsia y lila con rosas, mini rosas, gerberas, tulipanes, claveles, escabiosas moradas, ranúnculos y bayas de hypericum, envuelto en papel rosa en forma de estrella e incluye tarjeta personalizada. Nuestro arreglo más frondoso y espectacular, ideal para aniversarios, cumpleaños y esos momentos en los que quieres sorprender en grande.",
                categories: ["rosas", "gerberas", "tulipanes", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 253,
                name: "Base Blanca Lirios y Claveles Rosados",
                price: 350000,
                image: "assets/foto240.webp",
                description: "Elegante base de cerámica blanca acanalada con lirios rosados abiertos, claveles rosados y blancos, rosas, mini rosas, gypsophila y follaje verde, con tarjeta personalizada. Un arreglo delicado, aromático y listo para lucir en cualquier espacio: perfecto para cumpleaños, agradecimientos y detalles corporativos.",
                categories: ["lirios", "rosas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 255,
                name: "Ramo Eterno Amarillo",
                price: 88000,
                image: "assets/foto242.webp",
                description: "Bouquet de 8 rosas eternas amarillas, envuelto en papel translúcido con lazo. Un regalo luminoso que nunca se marchita, ideal para aniversarios, cumpleaños y ocasiones que merecen durar para siempre.",
                categories: ["flores-amarillas", "rosas-eternas", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 256,
                name: "Reina de Corazones",
                price: 270000,
                image: "assets/foto243.webp",
                description: "Espectacular ramo circular con 40 rosas rojas y cinturón de flores blancas tipo nube, con corona dorada al centro y envuelto en papel coreano. Una declaración de amor de alto impacto, pensada para coronar a quien reina en tu corazón.",
                categories: ["rosas", "bouquets", "premium", "amor-amistad", "precio-alto"]
            },
            {
                id: 257,
                name: "Todo Mi Corazón",
                price: 388000,
                image: "assets/foto244.webp",
                description: "Bouquet en forma de corazón con rosas rojas compactas, envuelto en papel blanco tipo pétalos y rematado con lazo de raso blanco y broche de perlas. El diseño más romántico del catálogo, ideal para aniversarios y propuestas.",
                categories: ["rosas", "bouquets", "premium", "amor-amistad", "precio-alto"]
            },
            {
                id: 258,
                name: "Romance en Rosa",
                price: 319000,
                image: "assets/foto245.webp",
                description: "Bouquet de rosas rojas, tulipanes blancos, pompones blancos y eucalipto, envuelto en papel rosa estampado con lazo de raso e incluye tarjeta personalizada. Combinación fresca y elegante que mezcla pasión y ternura.",
                categories: ["rosas", "tulipanes", "bouquets", "premium", "amor-amistad", "precio-alto"]
            },
            {
                id: 260,
                name: "Mi Sol y Mi Amor",
                price: 219000,
                image: "assets/foto247.webp",
                description: "Bouquet con 12 rosas rojas y 1 girasol al centro, gypsophila, eucalipto y chocolates Ferrero Rocher entre las flores, envuelto en papel negro con corazones e incluye tarjeta personalizada. El equilibrio perfecto entre pasión y alegría.",
                categories: ["rosas", "girasoles", "bouquets", "chocolates", "amor-amistad", "precio-medio"]
            },
            {
                id: 261,
                name: "Fuego y Sol",
                price: 362000,
                image: "assets/foto248.webp",
                description: "Ramo frondoso de girasoles grandes y rosas rojas con follaje, envuelto en papel beige y lazo rojo. Un arreglo imponente y luminoso que combina admiración y amor en una presentación de gran tamaño.",
                categories: ["girasoles", "rosas", "bouquets", "premium", "amor-amistad", "precio-alto"]
            },
            {
                id: 262,
                name: "Corazón Dorado",
                price: 212000,
                image: "assets/foto249.webp",
                description: "Caja en forma de corazón con rosas rojas, borde completo de chocolates Ferrero Rocher, mariposas doradas decorativas y lazo. Un detalle dulce y elegante, listo para entregar y sorprender.",
                categories: ["rosas", "cajas", "chocolates", "amor-amistad", "precio-medio"]
            },
            {
                id: 263,
                name: "Dulce Primavera",
                price: 155000,
                image: "assets/foto250.webp",
                description: "Bouquet mixto con girasol y surtido de flores disponibles de temporada, acompañado de 4 chocolates Zeus y envuelto en papel decorativo con lazo. Colorido, alegre y con excelente relación precio-tamaño.",
                categories: ["rosas", "gerberas", "girasoles", "bouquets", "chocolates", "amor-amistad", "precio-medio"]
            },
            {
                id: 264,
                name: "Jardín de Colores",
                price: 225000,
                image: "assets/foto251.webp",
                description: "Bouquet de girasoles con surtido de flores disponibles de temporada, envuelto en papel kraft con lazo e incluye tarjeta personalizada. Un jardín completo para quien alegra tus días.",
                categories: ["girasoles", "rosas", "bouquets", "premium", "amor-amistad", "precio-medio"]
            },
            {
                id: 265,
                name: "Canasta de Amor",
                price: 219000,
                image: "assets/foto252.webp",
                description: "Canasta blanca de mimbre con rosas rojas abiertas, follaje verde y lazos de raso rojo y plateado. Presentación clásica y romántica, lista para ubicar en casa u oficina sin necesidad de florero.",
                categories: ["rosas", "canastas", "amor-amistad", "precio-medio"]
            },
            {
                id: 266,
                name: "Orquídea Enamorada",
                price: 212000,
                image: "assets/foto253.webp",
                description: "Orquídea viva de dos varas, con color según disponibilidad, envuelta en papel decorativo con lazo de raso e incluye tarjeta personalizada. Un regalo duradero y sofisticado que sigue floreciendo semanas después.",
                categories: ["premium", "amor-amistad", "precio-medio"]
            },
            {
                id: 267,
                name: "Treinta Soles con Mariposas",
                price: 209000,
                image: "assets/foto254.webp",
                description: "Bouquet de 30 rosas amarillas envueltas en papel transparente con corazones y borde dorado, decorado con mariposas doradas e incluye tarjeta personalizada. Un ramo abundante y luminoso que transmite alegría, buena energía y nuevos comienzos.",
                categories: ["flores-amarillas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 268,
                name: "Amanecer Amarillo y Rosa",
                price: 169000,
                image: "assets/foto255.webp",
                description: "Bouquet de rosas amarillas con ramas de eucalipto, envuelto en papel rosado con detalle a cuadros amarillos y lazo de raso crema. Incluye tarjeta personalizada. Combinación fresca y juvenil que contrasta el amarillo vibrante con tonos pastel.",
                categories: ["flores-amarillas", "rosas", "bouquets", "precio-medio"],
                hidden: true
            },
            {
                id: 269,
                name: "Reina Dorada 50 Rosas",
                price: 445000,
                image: "assets/foto256.webp",
                description: "Imponente bouquet de 50 rosas amarillas envuelto en papel negro, coronado con tiara y decorado con mariposas doradas, con lazo dorado e incluye tarjeta personalizada. Un regalo de lujo para hacerla sentir como una reina.",
                categories: ["flores-amarillas", "rosas", "bouquets", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 270,
                name: "Dulzura Amarilla",
                price: 95000,
                image: "assets/foto257.webp",
                description: "Bouquet de rosas amarillas acompañadas de gypsophila blanca y solidago, envuelto en papel amarillo pastel con lazo a juego. Detalle delicado y económico que transmite ternura, alegría y buenos deseos.",
                categories: ["flores-amarillas", "rosas", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 271,
                name: "Luna Dorada 20 Rosas",
                price: 162000,
                image: "assets/foto258.webp",
                description: "Bouquet redondo de 20 rosas amarillas bordeadas con gypsophila, envuelto en papel blanco con lazo rústico e incluye tarjeta con mensaje personalizado. Diseño limpio y elegante donde el amarillo es el protagonista.",
                categories: ["flores-amarillas", "rosas", "bouquets", "coreano", "precio-medio"],
                hidden: true
            },
            {
                id: 272,
                name: "Rayos de Sol en Blanco",
                price: 149000,
                image: "assets/foto259.webp",
                description: "Bouquet de rosas amarillas con eucalipto fresco, envuelto en papel blanco con lazo amarillo. Presentación luminosa y moderna que resalta el color de las rosas. Ideal para regalar alegría y buena energía.",
                categories: ["flores-amarillas", "rosas", "bouquets", "precio-medio"],
                hidden: true
            },
            {
                id: 273,
                name: "Lirio de Sol",
                price: 74000,
                image: "assets/foto260.webp",
                description: "Bouquet de lirios amarillos y rosas amarillas con follaje verde y toques de flor blanca, envuelto en papel amarillo con lazo blanco. Detalle económico, fresco y perfumado que ilumina cualquier espacio.",
                categories: ["flores-amarillas", "lirios", "rosas", "bouquets", "precio-bajo"],
                hidden: true
            },
            {
                id: 274,
                name: "Campo de Lirios Amarillos",
                price: 140000,
                image: "assets/foto261.webp",
                description: "Bouquet silvestre de lirios amarillos, margaritas amarillas, solidago y eucalipto, envuelto en papel kraft y rosado con lazo rosa. Estilo natural y abundante, lleno de aroma y color. Los lirios se van abriendo con los días.",
                categories: ["flores-amarillas", "lirios", "bouquets", "precio-medio"]
            },
            {
                id: 275,
                name: "Cuadro Hot Wheels Motero",
                price: 85000,
                image: "assets/foto262.webp",
                description: "Cuadro con marco negro y moto Hot Wheels a escala, banderas de meta, llamas de carreras y tarjeta con mensaje personalizado, rematado con moño azul satinado. Un detalle original y duradero para el amante de las motos. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-bajo"],
                hidden: true
            },
            {
                id: 276,
                name: "Bouquet Doble Pista Hot Wheels",
                price: 130000,
                image: "assets/foto263.webp",
                description: "Bouquet con 2 carritos Hot Wheels coleccionables y 3 rosas azules de satín, envuelto en papel azul noche y dorado con lazo azul. El regalo perfecto para sorprender a quien ama los carros. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-bajo"],
                hidden: true
            },
            {
                id: 277,
                name: "Bouquet Piloto Hot Wheels",
                price: 70000,
                image: "assets/foto264.webp",
                description: "Bouquet con 1 carrito Hot Wheels coleccionable y rosa azul de satín, envuelto en papel azul noche y dorado con lazo azul. Detalle económico, divertido y con estilo. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-bajo"],
                hidden: true
            },
            {
                id: 278,
                name: "Gran Premio Hot Wheels",
                price: 220000,
                image: "assets/foto265.webp",
                description: "Gran bouquet con 5 carritos Hot Wheels coleccionables rodeados de abundante gypsophila blanca, envuelto en papel negro con borde dorado y lazo rojo. Una colección completa para el fanático de los autos. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-medio"],
                hidden: true
            },
            {
                id: 279,
                name: "Cono Turbo Hot Wheels",
                price: 75000,
                image: "assets/foto266.webp",
                description: "Cono negro con carrito Hot Wheels coleccionable, rosa roja natural y snacks dulces, decorado con moño amarillo y tarjeta. Un detalle divertido y lleno de sabor para regalar. Precio por un (1) cono; la foto muestra dos como referencia. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-bajo"],
                hidden: true
            },
            {
                id: 280,
                name: "Bouquet Batman Hot Wheels",
                price: 145000,
                image: "assets/foto267.webp",
                description: "Bouquet negro con carrito Hot Wheels coleccionable, figuras decorativas de Batman y moño azul satinado. El regalo ideal para los fans del caballero de la noche y de los carros. Especial Día de Hot Wheels (30 de septiembre).",
                categories: ["hot-wheels", "precio-bajo"],
                hidden: true
            },
            {
                id: 281,
                name: "Jardín de Lirios y Rosas",
                price: 315000,
                image: "assets/foto268.webp",
                description: "Gran bouquet de lirios rosados abiertos, rosas rojas, claveles rosados y gypsophila, envuelto en papel rosado y dorado con lazo rosa. Abundante, colorido y elegante: un regalo de lujo para celebrar un grado o un logro importante.",
                categories: ["lirios", "rosas", "bouquets", "premium", "graduacion", "precio-alto"]
            },
            {
                id: 282,
                name: "Alegría de Graduación",
                price: 145000,
                image: "assets/foto316.webp",
                description: "Bouquet colorido de gerberas fucsia y coral, rosas blancas, margaritas, perritos blancos y solidago, con mariposa dorada y birrete de graduación. Envuelto en papel blanco con lazo rosa. Alegre y lleno de vida para celebrar al nuevo profesional.",
                categories: ["gerberas", "bouquets", "graduacion", "precio-bajo"]
            },
            {
                id: 283,
                name: "Dulce Logro Rosado",
                price: 220000,
                image: "assets/foto270.webp",
                description: "Bouquet de rosas rosadas, lirios verdes, solidago y eucalipto, envuelto en papel coreano rosa con lazo a juego e incluye tarjeta con mensaje personalizado. Delicado y fresco, ideal para felicitar en su día de grado.",
                categories: ["rosas", "lirios", "bouquets", "coreano", "graduacion", "precio-medio"]
            },
            {
                id: 284,
                name: "Ternura en Rosa",
                price: 120000,
                image: "assets/foto271.webp",
                description: "Bouquet de lirios rosados, claveles rosados y rosas rojas, envuelto en papel rosa translúcido con lazo satinado. Detalle tierno y económico para felicitar a quien termina una etapa.",
                categories: ["lirios", "rosas", "bouquets", "graduacion", "precio-bajo"]
            },
            {
                id: 285,
                name: "Congratulations Rojo",
                price: 225000,
                image: "assets/foto272.webp",
                description: "Bouquet redondo de rosas rojas rodeadas de gypsophila, con banda “Congratulations”, birrete de graduación y mariposas doradas. Envuelto en papel negro con brillos. Elegante y memorable para celebrar el grado.",
                categories: ["rosas", "bouquets", "premium", "graduacion", "precio-medio"]
            },
            {
                id: 286,
                name: "Birrete Rosado",
                price: 175000,
                image: "assets/foto317.webp",
                description: "Bouquet de gerberas rosadas, rosas rosadas y gypsophila con birrete de graduación y tarjeta, envuelto en papel estilo periódico y blanco con lazo vinotinto. Moderno y tierno para felicitar al graduado.",
                categories: ["gerberas", "rosas", "bouquets", "graduacion", "precio-medio"]
            },
            {
                id: 287,
                name: "Princesa Hermosa",
                price: 395000,
                image: "assets/foto274.webp",
                description: "Espectacular bouquet de rosas rojas de satín con perlas, corona dorada, mariposas doradas y banda “Princesa hermosa”, bordeado de tulipanes blancos y envuelto en papel negro con líneas doradas. Rosas que no se marchitan: un recuerdo eterno para una persona muy especial.",
                categories: ["rosas-eternas", "tulipanes", "premium", "precio-alto"]
            },
            {
                id: 288,
                name: "Jardín Rosa Lavanda",
                price: 300000,
                image: "assets/foto275.webp",
                description: "Abundante bouquet de rosas en tonos rosa, durazno y lavanda, claveles rosados, lirios rosados, pompones blancos y espigas moradas, decorado con mariposas doradas. Envuelto en papel rosado con borde dorado. Un arreglo lleno de color y romanticismo para sorprender en grande.",
                categories: ["rosas", "lirios", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 289,
                name: "Canasta Dulce Primavera",
                price: 285000,
                image: "assets/foto276.webp",
                description: "Gran canasta de mimbre con lirios rosados, rosas rosadas, claveles, gerberas, margaritas blancas y eucalipto, rematada con un gran lazo rosa y tarjeta personalizada. Abundante, fresca y perfumada: un regalo imponente para celebrar a alguien muy especial.",
                categories: ["canastas", "lirios", "rosas", "gerberas", "premium", "precio-alto"]
            },
            {
                id: 290,
                name: "Tulipanes Eternos en Rosa",
                price: 75000,
                image: "assets/foto277.webp",
                description: "Bouquet con 3 tulipanes eternos en tonos rosa, rosas fucsia y claveles rosados, envuelto en papel coreano rosa con lazo satinado e incluye tarjeta personalizada. Detalle tierno y económico con tulipanes que no se marchitan.",
                categories: ["tulipanes", "rosas", "bouquets", "coreano", "precio-bajo"]
            },
            {
                id: 291,
                name: "Encanto Rosado",
                price: 120000,
                image: "assets/foto278.webp",
                description: "Bouquet de rosas rosadas, gerberas fucsia, mini claveles, margaritas blancas y crisantemo crema, envuelto en papel coreano rosa con lazo e incluye tarjeta personalizada. Fresco, alegre y delicado, ideal para sorprender en cualquier ocasión.",
                categories: ["gerberas", "rosas", "bouquets", "coreano", "precio-bajo"]
            },
            {
                id: 292,
                name: "Pasión Oriental",
                price: 165000,
                image: "assets/foto279.webp",
                description: "Bouquet de lirios stargazer rosados con rosas rojas, margaritas blancas y astromelias, envuelto en papel kraft dorado y rosado con lazo rojo. Una combinación intensa y perfumada que mezcla la pasión de las rosas con la elegancia de los lirios.",
                categories: ["lirios", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 293,
                name: "Nube de Lirios Rosados",
                price: 225000,
                image: "assets/foto280.webp",
                description: "Bouquet de lirios rosados y rosas rosadas rodeados de abundante gypsophila, envuelto en papel rosado con lazo e incluye tarjeta personalizada. Suave, romántico y muy aromático: los lirios se van abriendo con los días.",
                categories: ["lirios", "rosas", "bouquets", "coreano", "precio-medio"]
            },
            {
                id: 294,
                name: "Corazón de Gerberas",
                price: 68000,
                image: "assets/foto281.webp",
                description: "Bouquet de mini gerberas fucsia, rosadas y blancas con pompones lila y crisantemos verde limón, envuelto en papel blanco y rosado con estampado de corazones. Detalle alegre, colorido y económico para alegrar el día de alguien.",
                categories: ["gerberas", "pompones", "bouquets", "precio-bajo"]
            },
            {
                id: 295,
                name: "¿Quieres Ser Mi Novia?",
                price: 85000,
                image: "assets/foto282.webp",
                description: "Bouquet de mini gerberas, pompones y crisantemos en tonos rosa, blanco y verde limón, envuelto en papel con corazones y cruzado por una banda rosa con el mensaje “¿Quieres ser mi novia?”, moño satinado y mariposa dorada. La forma más tierna de hacer la gran pregunta.",
                categories: ["gerberas", "pompones", "bouquets", "precio-bajo"]
            },
            {
                id: 296,
                name: "Snoopy Rosa",
                price: 245000,
                image: "assets/foto283.webp",
                description: "Bouquet de rosas fucsia rodeadas de gypsophila, coronado con un peluche de Snoopy con moño rosado. Envuelto en papel rosado con estampado de margaritas e incluye tarjeta con mensaje personalizado. Un regalo tierno y divertido que combina flores y ternura.",
                categories: ["rosas", "bouquets", "precio-medio"]
            },
            {
                id: 297,
                name: "Snoopy Pasión Roja",
                price: 245000,
                image: "assets/foto284.webp",
                description: "Bouquet de rosas rojas con toques de gypsophila, coronado con un peluche de Snoopy con moños rojos. Envuelto en papel negro con líneas doradas y lazo rojo, incluye tarjeta con mensaje personalizado. Elegante y tierno a la vez, ideal para cumpleaños y aniversarios.",
                categories: ["rosas", "bouquets", "cumpleanos", "premium", "precio-medio"]
            },
            {
                id: 298,
                name: "Caja Corona de Satín",
                price: 250000,
                image: "assets/foto285.webp",
                description: "Caja redonda blanca con 15 rosas de satín en tonos rosa, fucsia y durazno con perlas, coronada con una corona dorada y rematada con moño rosado, incluye tarjeta personalizada. Un regalo elegante y duradero para hacerla sentir como una reina.",
                categories: ["rosas-eternas", "rosas", "cajas", "precio-medio"]
            },
            {
                id: 299,
                name: "Trío Rojo con Ferrero",
                price: 69000,
                image: "assets/foto286.webp",
                description: "Bouquet de 3 rosas rojas de satín acompañadas de 3 chocolates Ferrero Rocher, envuelto en papel negro con lazo rojo e incluye tarjeta personalizada. Un detalle romántico y dulce que no se marchita.",
                categories: ["rosas-eternas", "rosas", "chocolates", "bouquets", "precio-bajo"]
            },
            {
                id: 300,
                name: "Trío Rojo con Mariposa",
                price: 60000,
                image: "assets/foto287.webp",
                description: "Bouquet de 3 rosas rojas de satín con gypsophila dorada y una mariposa dorada, envuelto en papel blanco con lazo rojo e incluye tarjeta personalizada. Elegante, sencillo y duradero.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 301,
                name: "Dúo de Rosas Eternas",
                price: 43000,
                image: "assets/foto288.webp",
                description: "Bouquet de 2 rosas rojas de satín con hojas doradas, envuelto en papel crema con lazo rojo e incluye tarjeta personalizada. Un detalle económico y romántico que dura para siempre.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 302,
                name: "Rosa Única Eterna",
                price: 24000,
                image: "assets/foto289.webp",
                description: "1 rosa roja de satín envuelta en papel negro con corazones blancos y lazo rojo, incluye tarjeta personalizada. El detalle más sencillo para decir te quiero con una flor que no se marchita.",
                categories: ["rosas-eternas", "rosas", "precio-bajo"]
            },
            {
                id: 303,
                name: "Mi Princesa Azul",
                price: 188000,
                image: "assets/foto290.webp",
                description: "Bouquet de 14 rosas azules de satín con perlas, listón personalizado, 2 mariposas doradas y luces, envuelto en papel azul con corazones e incluye tarjeta personalizada. Un regalo que brilla de día y de noche.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"],
                hidden: true
            },
            {
                id: 304,
                name: "Lavanda Iluminada",
                price: 356000,
                image: "assets/foto291.webp",
                description: "Gran bouquet de 30 rosas lila de satín con corona o tiara, 3 mariposas doradas, luces y listón personalizado, envuelto en papel blanco con borde dorado e incluye tarjeta personalizada. Un arreglo imponente y lleno de luz para una ocasión inolvidable.",
                categories: ["rosas-eternas", "rosas", "bouquets", "premium", "precio-alto"],
                hidden: true
            },
            {
                id: 305,
                name: "Corazón Rojo Eterno",
                price: 106000,
                image: "assets/foto292.webp",
                description: "Arreglo en forma de corazón con 10 rosas rojas de satín (eternas) con perlas, mariposa dorada y moñito dorado, incluye tarjeta personalizada. Un símbolo de amor que dura para siempre.",
                categories: ["rosas-eternas", "rosas", "cajas", "precio-bajo"]
            },
            {
                id: 306,
                name: "Garfield con Rosas y Ferrero",
                price: 248000,
                image: "assets/foto293.webp",
                description: "Combo con 4 rosas rojas en caja negra con lazo rojo, peluche de Garfield y caja de 8 chocolates Ferrero Rocher, incluye tarjeta personalizada. Un regalo divertido, dulce y romántico a la vez.",
                categories: ["rosas", "chocolates", "cajas", "precio-medio"]
            },
            {
                id: 307,
                name: "Lotso Enamorado",
                price: 413000,
                image: "assets/foto294.webp",
                description: "Arreglo de 24 rosas de satín rojas y rosadas con perlas en base rosada con corazones, mariposa, decoración y peluche de Lotso, incluye tarjeta personalizada. El combo más tierno para enamorar con flores que no se marchitan.",
                categories: ["rosas-eternas", "rosas", "cajas", "premium", "precio-alto"]
            },
            {
                id: 308,
                name: "Sullivan en Rosas",
                price: 438000,
                image: "assets/foto295.webp",
                description: "Bouquet de 12 rosas de satín azules y lila con peluche de Sullivan, envuelto en papel lila con lazo azul. Un regalo tierno y original para los fans de los monstruos más adorables.",
                categories: ["rosas-eternas", "rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 309,
                name: "Stitch Cumpleañero",
                price: 363000,
                image: "assets/foto296.webp",
                description: "Bouquet de 15 rosas de satín rosadas y lila con tiara y listón personalizado, acompañado de un peluche de Stitch mediano. Colorido, tierno y perfecto para celebrar un cumpleaños.",
                categories: ["rosas-eternas", "rosas", "bouquets", "cumpleanos", "premium", "precio-alto"]
            },
            {
                id: 310,
                name: "Osito de Rosas Eternas",
                price: 169000,
                image: "assets/foto297.webp",
                description: "Osito pequeño hecho de rosas eternas rojas con moño negro, presentado en caja de acetato con 3 chocolates Ferrero Rocher e incluye tarjeta personalizada. Un regalo romántico y duradero que enamora a primera vista.",
                categories: ["rosas-eternas", "chocolates", "cajas", "precio-medio"]
            },
            {
                id: 311,
                name: "Bouquet 8 Rosas Eternas",
                price: 105000,
                image: "assets/foto298.webp",
                description: "Bouquet de 8 rosas de satín con perlas, en un solo tono o combinadas, envuelto en papel negro con lazo rojo e incluye tarjeta personalizada. Clásico, elegante y duradero.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 312,
                name: "Rosas y Ferrero Pasión",
                price: 158000,
                image: "assets/foto299.webp",
                description: "Bouquet de 9 rosas de satín rojas y rosadas intercaladas con 8 chocolates Ferrero Rocher, envuelto en papel rojo e incluye tarjeta personalizada. La combinación perfecta de amor y dulzura.",
                categories: ["rosas-eternas", "rosas", "chocolates", "bouquets", "precio-medio"]
            },
            {
                id: 313,
                name: "Kuromi Encantada",
                price: 248000,
                image: "assets/foto300.webp",
                description: "Bouquet de 12 rosas de satín negras y lila con 2 mariposas y peluche de Kuromi, envuelto en papel lila con borde dorado y lazo negro, incluye tarjeta personalizada. Un regalo original para las fans de Kuromi.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 314,
                name: "Hello Kitty en Rosas",
                price: 181000,
                image: "assets/foto301.webp",
                description: "Bouquet de 7 rosas eternas en tonos fucsia, rosado y blanco con peluche de Hello Kitty, envuelto en papel rosado e incluye tarjeta personalizada. Tierno, femenino y duradero.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 315,
                name: "Docena Roja Eterna",
                price: 158000,
                image: "assets/foto302.webp",
                description: "Bouquet de 12 rosas rojas de satín envuelto en papel blanco con lunares, incluye tarjeta personalizada. La clásica docena de rosas, ahora en versión que no se marchita.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 316,
                name: "Reina Azul y Blanca",
                price: 206000,
                image: "assets/foto303.webp",
                description: "Bouquet de 12 rosas de satín azules y blancas con corona o tiara y listón con el texto que tú elijas, envuelto en papel azul con borde dorado e incluye tarjeta personalizada. Para la reina de tu vida.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 317,
                name: "Reina Dorada Iluminada",
                price: 298000,
                image: "assets/foto304.webp",
                description: "Gran bouquet de 24 rosas doradas de satín con corona o tiara, 3 mariposas, luces y listón personalizado, envuelto en papel blanco con borde dorado e incluye tarjeta personalizada. Brillante y majestuoso, hecho para una reina.",
                categories: ["rosas-eternas", "rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 318,
                name: "Corazón de 13 Rosas",
                price: 194000,
                image: "assets/foto305.webp",
                description: "Base en forma de corazón con 13 rosas de satín rojas y blancas con perlas, mariposa dorada y luces, incluye tarjeta personalizada. Un detalle romántico que ilumina cualquier espacio.",
                categories: ["rosas-eternas", "rosas", "cajas", "precio-medio"]
            },
            {
                id: 319,
                name: "Mamá Eres Única",
                price: 98000,
                image: "assets/foto306.webp",
                description: "4 rosas rosadas de satín en base redonda con lazo, acompañadas de globo personalizado e incluye tarjeta personalizada. Un detalle tierno y duradero para celebrar a mamá o a esa persona especial.",
                categories: ["dia-madres", "rosas-eternas", "rosas", "cajas", "precio-bajo"]
            },
            {
                id: 320,
                name: "Rosas y Recuerdos",
                price: 158000,
                image: "assets/foto307.webp",
                description: "Bouquet de 8 rosas eternas rojas y blancas rodeadas de 8 fotos impresas en papel fotográfico, con mariposa e incluye tarjeta personalizada. Un regalo lleno de recuerdos para revivir sus mejores momentos juntos.",
                categories: ["rosas-eternas", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 321,
                name: "Girasoles Eternos",
                price: 98000,
                image: "assets/foto308.webp",
                description: "Bouquet de 7 girasoles de satín amarillos con centro negro, envuelto en papel negro y amarillo con corazones dorados. Un detalle alegre y luminoso que nunca se marchita.",
                categories: ["girasoles", "bouquets", "precio-bajo"]
            },
            {
                id: 322,
                name: "Gran Jardín de Girasoles Eternos",
                price: 195000,
                image: "assets/foto309.webp",
                description: "Gran bouquet repleto de girasoles de satín amarillos con centro negro, decorado con 3 mariposas doradas y envuelto en papel negro con líneas doradas, incluye tarjeta personalizada. Abundante, elegante y duradero, ideal para sorprender en grande.",
                categories: ["girasoles", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 323,
                name: "Cielo de Hortensias",
                price: 260000,
                image: "assets/foto310.webp",
                description: "Gran bouquet de hortensias azules con rosas crema, claveles blancos, espuelas moradas, craspedias amarillas y gypsophila, decorado con mariposas y envuelto en papel azul cielo con borde dorado. Un arreglo abundante y elegante en tonos azules para sorprender en grande.",
                categories: ["bouquets", "premium", "precio-alto"]
            },
            {
                id: 324,
                name: "Hortensia con Chocolatina",
                price: 65000,
                image: "assets/foto311.webp",
                description: "Bouquet con una hortensia azul y eucalipto fresco, acompañado de una chocolatina y tarjeta personalizada, envuelto en papel azul cielo con lazo blanco. Un detalle fresco y original para alegrar el día de alguien.",
                categories: ["bouquets", "chocolates", "precio-bajo"]
            },
            {
                id: 325,
                name: "Brisa Azul",
                price: 75000,
                image: "assets/foto312.webp",
                description: "Bouquet de hortensia azul con crisantemos blancos y flores silvestres, envuelto en papel azul con lazo blanco e incluye tarjeta personalizada. Delicado, fresco y lleno de calma.",
                categories: ["bouquets", "precio-bajo"]
            },
            {
                id: 326,
                name: "Nube de Hortensia",
                price: 94000,
                image: "assets/foto313.webp",
                description: "Bouquet de hortensia azul rodeada de abundante gypsophila, envuelto en papel blanco con lunares azules y lazo blanco satinado. Un detalle tierno y elegante en tonos suaves.",
                categories: ["bouquets", "precio-bajo"]
            },
            {
                id: 327,
                name: "Cumpleañero Azul",
                price: 125000,
                image: "assets/foto314.webp",
                description: "Bouquet de hortensias azules con rosas blancas, crisantemos y margaritas, envuelto en papel azul rey con lazo dorado e incluye tarjeta personalizada. Ideal para sorprender en su cumpleaños con un regalo fresco y elegante.",
                categories: ["rosas", "bouquets", "cumpleanos", "precio-bajo"]
            },
                    {
                id: 328,
                name: "Gran Amor 200 Rosas",
                price: 1225000,
                image: "assets/foto315.webp",
                description: "Espectacular bouquet redondo de 200 rosas rojas envuelto en papel blanco con bordes dorados, decorado con moño lila con perlas e incluye tarjeta personalizada. El regalo más imponente para una declaración de amor inolvidable.",
                categories: ["rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 329,
                name: "Angel Graduada",
                price: 285000,
                image: "assets/foto319.webp",
                description: "Bouquet de rosas rosadas rodeadas de abundante gypsophila con peluche de Angel con birrete y banda con mensaje personalizado, envuelto en papel rosado con flores. Un regalo tierno y divertido para celebrar su grado.",
                categories: ["graduacion", "rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 330,
                name: "Para la Graduada Más Hermosa",
                price: 498000,
                image: "assets/foto320.webp",
                description: "Gran bouquet de gerberas rosadas, rosas blancas y rosadas y gypsophila, con banda personalizada, birrete y pergamino de graduación, envuelto en varias capas de papel rosado. Un arreglo imponente para celebrar en grande su logro.",
                categories: ["graduacion", "gerberas", "rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 331,
                name: "Grado en Rosa Pastel",
                price: 81000,
                image: "assets/foto335.webp",
                description: "Bouquet de rosas color durazno, claveles rosados, crisantemos lila, gypsophila y eucalipto con birrete blanco de graduación, envuelto en papel rosado con lazo crema e incluye tarjeta personalizada. Delicado y elegante para felicitar en su día de grado.",
                categories: ["graduacion", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 332,
                name: "Dulce Graduación",
                price: 173000,
                image: "assets/foto322.webp",
                description: "Bouquet de rosas rosadas, gerberas rosadas, margaritas y eucalipto con birrete de graduación, envuelto en papel rosado con lazo a juego. Fresco, tierno y perfecto para celebrar el grado.",
                categories: ["graduacion", "rosas", "gerberas", "bouquets", "coreano", "precio-medio"]
            },
            {
                id: 333,
                name: "Logro en Kraft",
                price: 98000,
                image: "assets/foto323.webp",
                description: "Bouquet de gerbera rosada, rosas, claveles y eucalipto con birrete de graduación, envuelto en papel kraft beige con lazo rosa. Un detalle sencillo y bonito para felicitar al nuevo profesional.",
                categories: ["graduacion", "rosas", "gerberas", "bouquets", "precio-bajo"]
            },
            {
                id: 334,
                name: "Lirios del Grado",
                price: 135000,
                image: "assets/foto324.webp",
                description: "Bouquet de lirios blancos, rosas rosadas, astromelias y gypsophila con birrete de graduación, envuelto en papel blanco translúcido con lazo rosa. Elegante y perfumado para celebrar un gran logro.",
                categories: ["graduacion", "lirios", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 335,
                name: "Snoopy Graduado",
                price: 206000,
                image: "assets/foto325.webp",
                description: "Bouquet de rosas rosadas y blancas con eucalipto, coronado con un peluche de Snoopy con birrete, envuelto en papel rosado con lazo crema. Un regalo tierno y original para el día del grado.",
                categories: ["graduacion", "rosas", "bouquets", "precio-medio"]
            },
            {
                id: 336,
                name: "Caja Flore de Graduación",
                price: 216000,
                image: "assets/foto326.webp",
                description: "Caja redonda blanca con rosas fucsia y rosadas, claveles, crisantemos blancos y pompón amarillo, con birrete de graduación e incluye tarjeta personalizada. Abundante y colorida para celebrar el grado con estilo.",
                categories: ["graduacion", "rosas", "cajas", "precio-medio"]
            },
            {
                id: 337,
                name: "Celebración en Rosa",
                price: 148000,
                image: "assets/foto327.webp",
                description: "Bouquet de rosas fucsia, claveles rosados y durazno y astromelias con birrete de graduación, envuelto en papel rosado con lazo e incluye tarjeta personalizada. Alegre y lleno de color para felicitar al graduado.",
                categories: ["graduacion", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 338,
                name: "Lirios Rosados de Grado",
                price: 163000,
                image: "assets/foto328.webp",
                description: "Bouquet de lirios rosados y claveles rosados con birrete de graduación, envuelto en papel rosado con lazo e incluye tarjeta personalizada. Perfumado y romántico para celebrar su logro.",
                categories: ["graduacion", "lirios", "bouquets", "precio-medio"]
            },
            {
                id: 339,
                name: "Sol y Ferrero",
                price: 106000,
                image: "assets/foto329.webp",
                description: "Bouquet con girasol, rosas blanca y rosada, claveles, crisantemos y gypsophila, acompañado de una caja de chocolates Ferrero Rocher y tarjeta personalizada, envuelto en papel blanco con detalles dorados y lazo rosa. Alegre y dulce, perfecto para felicitar en su día de grado.",
                categories: ["graduacion", "girasoles", "rosas", "chocolates", "bouquets", "precio-bajo"]
            },
            {
                id: 340,
                name: "Siete Soles de Grado",
                price: 188000,
                image: "assets/foto330.webp",
                description: "Bouquet de 7 girasoles con gypsophila y birrete de graduación, envuelto en papel rosa palo con lazo amarillo e incluye tarjeta personalizada. Luminoso y alegre para celebrar al nuevo profesional.",
                categories: ["graduacion", "girasoles", "flores-amarillas", "bouquets", "precio-medio"]
            },
            {
                id: 341,
                name: "Rosas Rojas con Ferrero",
                price: 138000,
                image: "assets/foto331.webp",
                description: "Arreglo de rosas rojas con eucalipto y 3 chocolates Ferrero Rocher en base blanca con moño rojo, incluye tarjeta personalizada. Elegante y dulce, ideal para felicitar en su día de grado.",
                categories: ["graduacion", "rosas", "chocolates", "cajas", "precio-bajo"]
            },
            {
                id: 342,
                name: "Grado en Rojo",
                price: 250000,
                image: "assets/foto332.webp",
                description: "Gran bouquet redondo de rosas rojas rodeadas de gypsophila con birrete de graduación, envuelto en papel rosado. Clásico, elegante e imponente para celebrar el grado.",
                categories: ["graduacion", "rosas", "bouquets", "premium", "precio-medio"]
            },
            {
                id: 343,
                name: "Jardín Rosa con Perlas",
                price: 115000,
                image: "assets/foto333.webp",
                description: "Bouquet de lirio rosado, rosas rosadas, claveles, crisantemos, margaritas y astromelias, decorado con una tira de perlas y envuelto en papel rosado con lazo satinado e incluye tarjeta personalizada. Delicado, fresco y lleno de color para sorprender en cualquier ocasión.",
                categories: ["lirios", "rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 344,
                name: "Pasión 100 Rosas y Tulipanes",
                price: 780000,
                image: "assets/foto334.webp",
                description: "Espectacular bouquet redondo de 100 rosas rojas con 10 tulipanes blancos, envuelto en papel negro con líneas doradas, decorado con moño negro satinado con perlas e incluye tarjeta personalizada. Un regalo imponente y elegante para una ocasión inolvidable.",
                categories: ["rosas", "tulipanes", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 345,
                name: "Graduada de Ensueño",
                price: 338000,
                image: "assets/foto337.webp",
                description: "Gran bouquet de rosas rosadas y blancas decorado con mariposas doradas, birrete y pergamino de graduación con lazo rosa, envuelto en papel rosado con encaje de perlas. Abundante, delicado y elegante para celebrar en grande su día de grado.",
                categories: ["graduacion", "rosas", "bouquets", "premium", "precio-alto"]
            },
            {
                id: 346,
                name: "Orgullo Rosado",
                price: 98000,
                image: "assets/foto338.webp",
                description: "Bouquet de rosas rosadas con eucalipto fresco, envuelto en papel blanco con lazo lila e incluye tarjeta con mensaje personalizado. Sencillo, elegante y perfecto para decirle lo orgulloso que estás de ella.",
                categories: ["rosas", "bouquets", "precio-bajo"]
            },
            {
                id: 347,
                name: "Gratitud en Rosa",
                price: 169000,
                image: "assets/foto339.webp",
                description: "Bouquet de lirios blancos y rosados con rosas rosadas y gypsophila, envuelto en papel rosado y blanco con corazones y lazo rosa, incluye tarjeta con mensaje personalizado. Perfumado y romántico para agradecer y sorprender a alguien especial.",
                categories: ["lirios", "rosas", "bouquets", "precio-medio"]
            },
];
