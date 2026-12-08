import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { ArrowLeftOutlined, ArrowRightOutlined, CheckOutlined, UserOutlined, EnvironmentOutlined, ShopOutlined, CarOutlined, SafetyCertificateOutlined, ExperimentOutlined } from "@ant-design/icons";
import itens from "../../../mocks/Products";
import { readProfile, defaultProfile, maskPhone, maskCep } from "../../../utils/demoProfile";
import "./Checkout.css";

const initialCustomer = { nome: "", telefone: "", cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "", observacoes: "" };
function readCheckout() { try { return JSON.parse(sessionStorage.getItem("encanto_checkout")); } catch { return null; } }
function getActiveProfile() {
  try { const session = JSON.parse(sessionStorage.getItem("encanto_session")); return session?.id === "encanto-demo" && session?.simulated === true ? readProfile() : null; } catch { return null; }
}
function customerFromProfile(profile) { return Object.fromEntries(Object.keys(initialCustomer).map(key => [key, profile?.[key] || ""])); }
function formatCurrency(value) { return Number(value).toLocaleString("pt-BR", {style:"currency", currency:"BRL"}); }
const addressFields = [["cep","CEP","00000-000"],["rua","Rua","Nome da rua"],["numero","Número","123"],["complemento","Complemento","Opcional"],["bairro","Bairro","Bairro"],["cidade","Cidade","Cidade"]];
export default function Checkout() {
  const navigate = useNavigate();
  const [savedCheckout] = useState(readCheckout);
  const [profile] = useState(getActiveProfile);
  const [deliveryType,setDeliveryType] = useState(savedCheckout?.deliveryType || "entrega");
  const [customer,setCustomer] = useState(() => ({...initialCustomer, ...(profile?.useSavedAddress ? customerFromProfile(profile) : {}), ...savedCheckout?.customer}));
  const [error,setError] = useState("");
  const listProducts = itens.flatMap(item => { try { const raw = localStorage.getItem(item.id); return raw ? [{...JSON.parse(raw),id:item.id}] : []; } catch { return []; } });
  const subtotal = listProducts.reduce((total,product) => total + product.price * product.count,0);
  const deliveryFee = deliveryType === "entrega" ? 9.9 : 0;
  const total = subtotal + deliveryFee;
  function handleChange(event) { const {name,value} = event.target; setCustomer(previous => ({...previous,[name]:name === "cep" ? maskCep(value) : name === "telefone" ? maskPhone(value) : value})); setError(""); }
  function fillDemoData() { setCustomer(customerFromProfile(defaultProfile)); setError(""); }
  function handleSubmit(event) {
    event.preventDefault();
    if (!customer.nome.trim() || customer.telefone.replace(/\D/g, "").length !== 11) return setError("Informe um nome fictício e um telefone com 11 dígitos.");
    if (deliveryType === "entrega" && (customer.cep.replace(/\D/g, "").length !== 8 || ["rua","numero","bairro","cidade"].some(key => !customer[key].trim()))) return setError("Preencha o endereço e informe um CEP com 8 dígitos.");
    const orderData = { customer, deliveryType, products:listProducts, subtotal, deliveryFee, total, createdAt:new Date().toISOString() };
    try { sessionStorage.removeItem("encanto_last_order"); sessionStorage.setItem("encanto_checkout",JSON.stringify(orderData)); navigate("/delivery/pagamento"); } catch { setError("Não foi possível salvar os dados neste navegador."); }
  }
  if (!listProducts.length) return <Navigate to="/delivery/carrinho" replace />;
  return (
    <div className="checkout-wrapper">
    <div className="checkout-page">
      <div className="checkout-header"><button type="button" className="checkout-back" onClick={() => navigate("/delivery/carrinho")}><ArrowLeftOutlined /> Voltar ao carrinho</button><h1>Finalizar pedido</h1><p>Preencha os dados para continuar com seu pedido.</p></div>
      <div className="checkout-steps">
        <div className="checkout-step completed"><span><CheckOutlined /></span><p>Carrinho</p></div><div className="checkout-step-line completed"></div>
        <div className="checkout-step active"><span>2</span><p>Entrega</p></div><div className="checkout-step-line"></div>
        <div className="checkout-step"><span>3</span><p>Pagamento</p></div><div className="checkout-step-line"></div><div className="checkout-step"><span>4</span><p>Confirmação</p></div>
      </div>
      <form className="checkout-container" onSubmit={handleSubmit} autoComplete="off">
        <div className="checkout-details">
          <section className="checkout-card">
            <div className="checkout-section-header"><h2><UserOutlined /> Identificação</h2><button type="button" className="checkout-demo-button" onClick={fillDemoData}><ExperimentOutlined /> Preencher dados fictícios</button>
              {profile && <button type="button" className="checkout-demo-button" onClick={() => {setCustomer(old => ({...customerFromProfile(profile),observacoes:old.observacoes}));setError("");}}><UserOutlined /> Usar dados do perfil</button>}
            </div>
            <div className="checkout-fields">
              <div className="checkout-field"><label htmlFor="checkout-nome">Nome completo *</label><input id="checkout-nome" name="nome" value={customer.nome} onChange={handleChange} placeholder="Informe um nome fictício" required /></div>
              <div className="checkout-field"><label htmlFor="checkout-telefone">Telefone *</label><input id="checkout-telefone" type="tel" name="telefone" value={customer.telefone} onChange={handleChange} placeholder="(00) 00000-0000" required /></div>
            </div>
          </section>
          <section className="checkout-card"><h2><EnvironmentOutlined /> Como deseja receber seu pedido?</h2><div className="checkout-delivery-options">
            <label className={`checkout-delivery-option ${deliveryType === "entrega" ? "selected" : ""}`}><input type="radio" name="deliveryType" value="entrega" checked={deliveryType === "entrega"} onChange={() => {setDeliveryType("entrega");setError("");}} /><CarOutlined /><div><strong>Entrega em domicílio</strong><small>35 a 50 minutos</small></div><b>R$ 9,90</b></label>
            <label className={`checkout-delivery-option ${deliveryType === "retirada" ? "selected" : ""}`}><input type="radio" name="deliveryType" value="retirada" checked={deliveryType === "retirada"} onChange={() => {setDeliveryType("retirada");setError("");}} /><ShopOutlined /><div><strong>Retirada no restaurante</strong><small>20 a 30 minutos</small></div><b>Grátis</b></label>
          </div></section>
          {deliveryType === "entrega" && <section className="checkout-card"><h2><EnvironmentOutlined /> Endereço de entrega</h2><div className="checkout-fields">{addressFields.map(([name,label,placeholder]) => <div className="checkout-field" key={name}><label htmlFor={`checkout-${name}`}>{label}{name !== "complemento" ? " *" : ""}</label><input id={`checkout-${name}`} name={name} value={customer[name]} onChange={handleChange} placeholder={placeholder} required={name !== "complemento"} maxLength={name === "cep" ? 9 : 120} inputMode={name === "cep" ? "numeric" : undefined} /></div>)}</div></section>}
          <section className="checkout-card"><h2>Observações do pedido</h2><div className="checkout-field"><textarea name="observacoes" aria-label="Observações do pedido" value={customer.observacoes} onChange={handleChange} placeholder="Alguma preferência ou observação?" rows={3} maxLength={300} /></div></section>
        </div>
        <aside className="checkout-summary"><section className="checkout-card"><h2>Resumo do pedido</h2>
          <div className="checkout-products">{listProducts.map(product => <div className="checkout-product" key={product.id}><img src={product.img} alt={product.name} /><div className="checkout-product-info"><p>{product.name}</p><small>Quantidade: {product.count}</small><strong>{formatCurrency(product.price * product.count)}</strong></div></div>)}</div>
          <div className="checkout-divider"></div><div className="checkout-summary-line"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="checkout-summary-line"><span>Taxa de entrega</span><span>{deliveryFee ? formatCurrency(deliveryFee) : "Grátis"}</span></div><div className="checkout-divider"></div><div className="checkout-total"><span>Total do pedido</span><strong>{formatCurrency(total)}</strong></div>
          {error && <p role="alert" style={{color:"#a52a2a",marginTop:15}}>{error}</p>}
          <button type="submit" className="checkout-continue">Continuar para pagamento <ArrowRightOutlined /></button><div className="checkout-notice"><SafetyCertificateOutlined /><p>Ambiente demonstrativo. Utilize somente dados fictícios. Nenhuma cobrança real será realizada.</p></div>
        </section></aside>
      </form>
    </div></div>
  );
}
