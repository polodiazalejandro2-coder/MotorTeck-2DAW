const BASE_URL = "http://localhost:3000/api";

async function probarServicios() {
  try {
    // 1. Crear un servicio (POST)
    const crearRes = await fetch(`${BASE_URL}/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Cambio de aceite y filtro",
        description: "Aceite sintético y filtro nuevo",
        price: 75.0,
        duration_minutes: 40,
      }),
    });
    const creado = await crearRes.json();
    console.log("POST -> Estado:", crearRes.status, creado);

    // 2. Listar servicios (GET)
    const listarRes = await fetch(`${BASE_URL}/services`);
    const lista = await listarRes.json();
    console.log("GET -> Estado:", listarRes.status, lista);
  } catch (error) {
    console.error("Error de conexión:", error.message);
  }
}

probarServicios();

async function probarProductos() {
  try {
    // 1. Crear un producto (POST)
    const crearRes = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Filtro de aceite Bosch",
        description: "Filtro de aceite para turismo",
        price: 14.5,
        stock: 20,
        image_url: null,
        brand_id: 1,
        category_id: 1,
      }),
    });

    const creado = await crearRes.json();
    console.log("POST producto -> Estado:", crearRes.status, creado);

    // 2. Listar productos (GET)
    const listarRes = await fetch(`${BASE_URL}/products`);
    const lista = await listarRes.json();
    console.log("GET productos -> Estado:", listarRes.status, lista);
  } catch (error) {
    console.error("Error en prueba de productos:", error.message);
  }
}

// Comenta probarServicios() si no quieres crear otro servicio en cada ejecución
// probarServicios();
probarProductos();