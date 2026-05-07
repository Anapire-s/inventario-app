import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000/api/products";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  created_at: string;
}

const emptyForm = { name: "", description: "", price: "", stock_quantity: "" };

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);

  const load = async () => {
    const res = await axios.get(API);
    setProducts(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSubmit = async () => {
    const data = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      stock_quantity: parseInt(form.stock_quantity),
    };
    if (editId) {
      await axios.put(`${API}/${editId}`, data);
    } else {
      await axios.post(API, data);
    }
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
    load();
  };

  const handleEdit = (p: Product) => {
    setForm({
      name: p.name,
      description: p.description,
      price: String(p.price),
      stock_quantity: String(p.stock_quantity),
    });
    setEditId(p.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Deletar produto?")) {
      await axios.delete(`${API}/${id}`);
      load();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#aac0da",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "32px 16px",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#1a2f4a",
              letterSpacing: "-0.5px",
              margin: 0,
            }}
          >
            Gestão de Inventário
          </h1>
          <p style={{ color: "#5a7a9a", marginTop: 6, fontSize: 14 }}>
            Gerencie seus produtos com facilidade
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          <input
            placeholder=" Buscar produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: "12px 16px",
              fontSize: 15,
              borderRadius: 12,
              border: "1.5px solid #b8d4ee",
              background: "white",
              outline: "none",
              color: "#1a2f4a",
            }}
          />
          <button
            onClick={() => {
              setShowForm(true);
              setEditId(null);
              setForm(emptyForm);
            }}
            style={{
              padding: "12px 24px",
              background: "#2a6db5",
              color: "white",
              border: "none",
              borderRadius: 12,
              cursor: "pointer",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.3px",
            }}
          >
            + Adicionar
          </button>
        </div>

        {showForm && (
          <div
            style={{
              background: "white",
              padding: 24,
              borderRadius: 16,
              marginBottom: 20,
              boxShadow: "0 2px 12px rgba(42,109,181,0.1)",
              border: "1px solid #b8d4ee",
            }}
          >
            <h3 style={{ color: "#1a2f4a", marginBottom: 16, fontWeight: 600 }}>
              {editId ? "✏️ Editar Produto" : "➕ Novo Produto"}
            </h3>
            {[
              { field: "name", label: "Nome do produto" },
              { field: "description", label: "Descrição" },
              { field: "price", label: "Preço (ex: 19,90)" },
              { field: "stock_quantity", label: "Quantidade em estoque" },
            ].map(({ field, label }) => (
              <input
                key={field}
                placeholder={label}
                value={form[field as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                style={{
                  display: "block",
                  width: "100%",
                  marginBottom: 12,
                  padding: "12px 16px",
                  borderRadius: 10,
                  border: "1.5px solid #b8d4ee",
                  fontSize: 15,
                  outline: "none",
                  color: "#1a2f4a",
                  boxSizing: "border-box",
                }}
              />
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "10px 24px",
                  background: "#2a6db5",
                  color: "white",
                  border: "none",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                {editId ? "Salvar" : "Criar"}
              </button>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  padding: "10px 24px",
                  background: "#e8f0f8",
                  color: "#5a7a9a",
                  border: "none",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            background: "white",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(42,109,181,0.08)",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#2a6db5" }}>
                {["Nome", "Descrição", "Preço", "Estoque", "Ações"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "14px 16px",
                      textAlign: "left",
                      color: "white",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    background: i % 2 === 0 ? "#f4f9ff" : "white",
                    borderBottom: "1px solid #e8f0f8",
                  }}
                >
                  <td
                    style={{
                      padding: "14px 16px",
                      color: "#1a2f4a",
                      fontWeight: 500,
                    }}
                  >
                    {p.name}
                  </td>
                  <td style={{ padding: "14px 16px", color: "#5a7a9a" }}>
                    {p.description}
                  </td>
                  <td
                    style={{
                      padding: "14px 16px",
                      color: "#1a2f4a",
                      fontWeight: 500,
                    }}
                  >
                    R$ {Number(p.price).toFixed(2)}
                  </td>
                  <td style={{ padding: "14px 16px", color: "#1a2f4a" }}>
                    {p.stock_quantity}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <button
                      onClick={() => handleEdit(p)}
                      style={{
                        marginRight: 8,
                        padding: "6px 14px",
                        background: "#e8f0f8",
                        color: "#2a6db5",
                        border: "none",
                        borderRadius: 8,
                        cursor: "pointer",
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                       Editar
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        padding: "6px 14px",
                        background: "#fde8e8",
                        color: "#c0392b",
                        border: "none",
                        borderRadius: 8,
                        cursor: "pointer",
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                      Deletar
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      padding: 32,
                      textAlign: "center",
                      color: "#8aa8c4",
                      fontSize: 15,
                    }}
                  >
                    Nenhum produto encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
