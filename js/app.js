const sections = document.querySelectorAll('section');
const navItems = Array.from(document.querySelectorAll('.sidebar-item'));
const scrollNavItems = navItems.filter((item) => item.dataset.target);

const BRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const IMAGE_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23181818%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23666666%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2220%22%20dy%3D%22.3em%22%3EImagem%20indisponivel%3C%2Ftext%3E%3C%2Fsvg%3E";
const DEFAULT_PACKAGING = 2;
const TIKTOK_RATE_REFERENCE = 5;
const PAYMENT_RATE_REFERENCE = 3;
const AFFILIATE_RATE_REFERENCE = 12;
const IMPLEMENTATION_BALANCE_REFERENCE = 3800;
const SETUP_INFRA_REFERENCE = 790;
const TRAFFIC_REFERENCE = 1000;
const MANAGEMENT_REFERENCE = 3500;
const TINY_REFERENCE = 49;
const ACCOUNTING_REFERENCE = 200;
const MONTHLY_CORE_REFERENCE = TINY_REFERENCE + ACCOUNTING_REFERENCE;
const STARTUP_REFERENCE = 5590;

const PRODUCT_DATA = {
    electronics: [
        {
            status: 'watch',
            badge: 'Monitorar preco',
            badgeClass: 'badge-yellow',
            name: 'Lampada LED RGB 5W com controle',
            subtitle: 'Eletronico de entrada com apelo visual bom para video curto.',
            image: 'assets/eletronicos-thumbs/kapbom-037.jpg',
            meta: 'Caixa leve | 100 un',
            marketText: 'R$ 22,98',
            marketContext: 'Faixa observada / benchmark',
            unitCost: 12,
            unitReserve: 2,
            baseCost: 14,
            boxQty: 100,
            boxInvestment: 1200,
            targetPrice: 26.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Boa tese para testar eletrônicos sem travar muito caixa, mas ainda pede preco melhor ou oferta em combo.'
        },
        {
            status: 'watch',
            badge: 'Monitorar ticket',
            badgeClass: 'badge-yellow',
            name: 'Suporte automotivo 360',
            subtitle: 'Produto simples e utilitario, bom para criativo com dor de uso.',
            image: 'assets/eletronicos-thumbs/it-blue-023.jpg',
            meta: 'Caixa leve | 100 un',
            marketText: 'R$ 9,41 – 11,31',
            marketContext: 'Faixa observada / benchmark',
            unitCost: 9,
            unitReserve: 1.5,
            baseCost: 10.5,
            boxQty: 100,
            boxInvestment: 900,
            targetPrice: 17.9,
            packaging: DEFAULT_PACKAGING,
            note: 'E bom para teste de criativo, mas com o preco observado a margem fica apertada. Funciona melhor se sustentarmos mais valor percebido.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Microfone sem fio com estojo',
            subtitle: 'Conversa direto com creator economy e com o proprio ecossistema do TikTok.',
            image: 'assets/eletronicos-thumbs/inova-018.jpg',
            meta: 'Ticket alto | 100 un',
            marketText: 'R$ 149,00',
            marketContext: 'Preco alvo inicial',
            unitCost: 72,
            unitReserve: 2,
            baseCost: 74,
            boxQty: 100,
            boxInvestment: 7200,
            targetPrice: 149,
            packaging: DEFAULT_PACKAGING,
            note: 'Tem margem boa e tese forte, mas exige caixa pesado porque a caixa master trava muito capital.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Smartwatch S23 Ultra Max',
            subtitle: 'Produto com valor percebido mais alto e potencial de ticket melhor.',
            image: 'assets/eletronicos-thumbs/inova-004.jpg',
            meta: 'Ticket alto | 100 un',
            marketText: 'R$ 199,00',
            marketContext: 'Preco alvo inicial',
            unitCost: 85,
            unitReserve: 2,
            baseCost: 87,
            boxQty: 100,
            boxInvestment: 8500,
            targetPrice: 199,
            packaging: DEFAULT_PACKAGING,
            note: 'Boa margem unitária, mas é um produto de entrada só se o caixa permitir uma caixa master premium.'
        },
        {
            status: 'pending',
            badge: 'Cotacao pendente',
            badgeClass: 'badge-gray',
            name: 'Bateria portatil 4 em 1',
            subtitle: 'Linha temática interessante e com apelo visual diferenciado.',
            image: 'assets/eletronicos-thumbs/i2go-001.jpg',
            meta: 'Tema forte | dados pendentes',
            marketText: 'R$ 16,89 – 27,74',
            marketContext: 'Faixa observada / benchmark',
            unitCost: null,
            unitReserve: 2,
            baseCost: null,
            boxQty: null,
            boxInvestment: null,
            targetPrice: 23.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Mantemos como opcao interessante, mas sem preco e sem quantidade por caixa nao faz sentido prometer margem.'
        },
        {
            status: 'pending',
            badge: 'Cotacao pendente',
            badgeClass: 'badge-gray',
            name: 'Headphone 560 sem fio ANC',
            subtitle: 'Pode fugir da guerra do TWS basico se o preco de compra vier bom.',
            image: 'assets/eletronicos-thumbs/i2go-002.jpg',
            meta: 'Produto premium | dados pendentes',
            marketText: 'R$ 14,94',
            marketContext: 'Benchmark observado',
            unitCost: null,
            unitReserve: 2,
            baseCost: null,
            boxQty: null,
            boxInvestment: null,
            targetPrice: 39.9,
            packaging: DEFAULT_PACKAGING,
            note: 'A tese e boa, mas o item so pode entrar no plano depois que a cotacao fechar a conta de fato.'
        }
    ],
    house: [
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Papel parede anti-oleo marmore',
            subtitle: 'Caixa leve e uma das melhores relacoes entre investimento e margem do recorte.',
            image: 'assets/casa-decoracao-imagens/casa-015_cb5026.png',
            meta: '8.313 pedidos/mes',
            marketText: 'R$ 28,07 – 37,78',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 7.19,
            unitReserve: 2,
            baseCost: 9.19,
            boxQty: 24,
            boxInvestment: 172.56,
            targetPrice: 29.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Bom exemplo de item com caixa master leve e margem suficientemente respirável para o início.'
        },
        {
            status: 'watch',
            badge: 'Monitorar ticket',
            badgeClass: 'badge-yellow',
            name: 'Mini mixer para bebidas',
            subtitle: 'Produto demonstrável e barato, mas muito sensível a ticket.',
            image: 'assets/casa-decoracao-imagens/casa-005_ck4542.png',
            meta: '11.838 pedidos/mes',
            marketText: 'R$ 15,99',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 6.43,
            unitReserve: 2.5,
            baseCost: 8.93,
            boxQty: 48,
            boxInvestment: 308.64,
            targetPrice: 18.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Tem boa demanda, mas so fecha melhor com bundle, posicionamento mais premium ou custo operacional menor.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Saboneteira adesiva',
            subtitle: 'Produto simples, barato e com bastante flexibilidade de preço.',
            image: 'assets/casa-decoracao-imagens/casa-020_ck4041.png',
            meta: '8.814 pedidos/mes',
            marketText: 'R$ 12,20 – 25,46',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 4.68,
            unitReserve: 1,
            baseCost: 5.68,
            boxQty: 60,
            boxInvestment: 280.8,
            targetPrice: 18,
            packaging: DEFAULT_PACKAGING,
            note: 'Boa opcao de entrada porque a caixa master ainda e razoavel e a margem responde bem ao preco.'
        },
        {
            status: 'watch',
            badge: 'Nao priorizar agora',
            badgeClass: 'badge-red',
            name: 'Picador multifuncao USB 200 ml',
            subtitle: 'Visualmente forte para video, mas o fornecedor atual pressiona muito a conta.',
            image: 'assets/casa-decoracao-imagens/casa-004_ck6041.png',
            meta: '23.159 pedidos/mes',
            marketText: 'R$ 13,49',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 30.15,
            unitReserve: 2.5,
            baseCost: 32.65,
            boxQty: 12,
            boxInvestment: 361.8,
            targetPrice: 45,
            packaging: DEFAULT_PACKAGING,
            note: 'A tese de video e boa, mas com este custo o item nao e boa porta de entrada para agora.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Kit 50 formas para air fryer',
            subtitle: 'Produto de impulso com caixa leve e bom uso em criativo demonstrativo.',
            image: 'assets/casa-decoracao-imagens/casa-007_ck8010.png',
            meta: '6.036 pedidos/mes',
            marketText: 'R$ 11,30 – 12,82',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 4.72,
            unitReserve: 1,
            baseCost: 5.72,
            boxQty: 60,
            boxInvestment: 283.2,
            targetPrice: 12.8,
            packaging: DEFAULT_PACKAGING,
            note: 'Nao e o maior ticket do mix, mas ajuda como item de giro e teste com caixa inicial mais controlada.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Prateleira plastico PET',
            subtitle: 'Item funcional que ganha margem conforme melhoramos o posicionamento do criativo.',
            image: 'assets/casa-decoracao-imagens/casa-019_ck7696.png',
            meta: '8.604 pedidos/mes',
            marketText: 'R$ 13,99 – 23,88',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 6.52,
            unitReserve: 1.5,
            baseCost: 8.02,
            boxQty: 36,
            boxInvestment: 234.72,
            targetPrice: 21.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Boa opcao para trabalhar faixa media de ticket sem exigir caixa master pesado.'
        },
        {
            status: 'ready',
            badge: 'Entrar agora',
            badgeClass: 'badge-green',
            name: 'Papel parede cimento queimado',
            subtitle: 'Linha com valor percebido melhor e mais espaco para sustentar ticket.',
            image: 'assets/casa-decoracao-imagens/casa-013_cb4756.png',
            meta: '8.313 pedidos/mes',
            marketText: 'R$ 28,07 – 37,78',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 12.19,
            unitReserve: 2,
            baseCost: 14.19,
            boxQty: 40,
            boxInvestment: 487.6,
            targetPrice: 32.9,
            packaging: DEFAULT_PACKAGING,
            note: 'Tem um caixa master maior do que o papel marmore, mas ainda assim fecha melhor do que varios itens de decor utilitaria.'
        },
        {
            status: 'watch',
            badge: 'Nao priorizar agora',
            badgeClass: 'badge-red',
            name: 'Umidificador LED 400 ml',
            subtitle: 'A demanda e forte, mas o fornecedor atual deixa a margem espremida.',
            image: 'assets/casa-decoracao-imagens/casa-011_cb3282.png',
            meta: '43.528 pedidos/mes',
            marketText: 'R$ 16,49 – 19,99',
            marketContext: 'Faixa observada no TikTok',
            unitCost: 15.21,
            unitReserve: 2.5,
            baseCost: 17.71,
            boxQty: 24,
            boxInvestment: 365.04,
            targetPrice: 19.99,
            packaging: DEFAULT_PACKAGING,
            note: 'Serve como prova de demanda, mas nao como prioridade de compra com este custo de entrada.'
        }
    ]
};

const observerOptions = { root: null, rootMargin: '0px', threshold: 0.35 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            scrollNavItems.forEach((item) => {
                item.classList.toggle('active', item.getAttribute('data-target') === entry.target.id);
            });
        }
    });
}, observerOptions);

sections.forEach((section) => observer.observe(section));

navItems.forEach((item) => {
    item.addEventListener('click', function () {
        const href = this.getAttribute('data-href');
        const isMobileNav = window.innerWidth < 768;

        if (href) {
            if (isMobileNav) closeMobileMenu();
            window.location.href = href;
            return;
        }

        const target = this.getAttribute('data-target');
        if (target) scrollToSection(target);

        if (isMobileNav) {
            closeMobileMenu();
        }
    });
});

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;

    const isMobileNav = window.innerWidth < 768;
    const offset = isMobileNav ? 72 : 16;

    window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth'
    });
}

function closeMobileMenu() {
    document.querySelector('.sidebar')?.classList.remove('mobile-open');
    document.querySelector('.mobile-overlay')?.classList.remove('visible');
    document.body.classList.remove('menu-open');
}

function toggleMobileMenu() {
    document.querySelector('.sidebar')?.classList.toggle('mobile-open');
    document.querySelector('.mobile-overlay')?.classList.toggle('visible');
    document.body.classList.toggle('menu-open');
}

function formatCurrency(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return 'A confirmar';
    }
    return BRL.format(Number(value));
}

function formatUnits(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return 'A confirmar';
    }
    return `${Number(value)} un`;
}

function getNumericInputValue(id, fallback) {
    const value = parseFloat(document.getElementById(id)?.value);
    return Number.isFinite(value) ? value : fallback;
}

function getRateValue(id, fallback) {
    return getNumericInputValue(id, fallback) / 100;
}

function getVariableRates() {
    const tiktok = getRateValue('calc2-rate-tiktok', TIKTOK_RATE_REFERENCE);
    const payment = getRateValue('calc2-rate-payment', PAYMENT_RATE_REFERENCE);
    const affiliate = getRateValue('calc2-rate-affiliate', AFFILIATE_RATE_REFERENCE);

    return {
        tiktok,
        payment,
        affiliate,
        total: tiktok + payment + affiliate
    };
}

function getBaseVariableRateTotal() {
    return (TIKTOK_RATE_REFERENCE + PAYMENT_RATE_REFERENCE + AFFILIATE_RATE_REFERENCE) / 100;
}

function getCurrentMonthlyFixedReference() {
    return MONTHLY_CORE_REFERENCE;
}

function computeMargin(venda, baseCost, packaging) {
    const comissao = venda * getBaseVariableRateTotal();
    const margem = venda - baseCost - comissao - packaging;
    const pct = venda > 0 ? (margem / venda) * 100 : 0;

    return {
        commission: comissao,
        margin: margem,
        pct
    };
}

function getMarginTone(pct) {
    if (pct >= 25) return 'metric-positive';
    if (pct >= 10) return 'metric-warning';
    return 'metric-negative';
}

function getSummaryBucket(status) {
    if (status === 'ready') return 'ready';
    if (status === 'pending') return 'pending';
    return 'watch';
}

function buildMetric(label, value, extraClass = '') {
    return `
        <div class="metric-card ${extraClass}">
            <span class="metric-label">${label}</span>
            <strong class="metric-value">${value}</strong>
        </div>
    `;
}

function buildProductCard(product) {
    const packagingCost = Number.isFinite(product.unitReserve)
        ? product.unitReserve
        : (Number.isFinite(product.packaging) ? product.packaging : DEFAULT_PACKAGING);
    const hasCosts = Number.isFinite(product.unitCost);
    const packagingValue = formatCurrency(packagingCost);
    const marginData = hasCosts ? computeMargin(product.targetPrice, product.unitCost, packagingCost) : null;
    const marginLabel = marginData ? `${marginData.pct.toFixed(1)}%` : 'Cotacao pendente';
    const marginClass = marginData ? getMarginTone(marginData.pct) : 'metric-neutral';

    const calcMarkup = hasCosts
        ? `
            <details class="mini-calc" data-unit-cost="${product.unitCost}" data-packaging="${packagingCost}">
                <summary>Simular margem com outro preco</summary>
                <div class="mini-calc-grid">
                    <div class="mini-input-row">
                        <span class="caption">Preco alvo usado na conta</span>
                        <input type="number" class="mini-preco" value="${product.targetPrice}" step="0.01" oninput="calcMini(this)">
                    </div>
                    <div class="mini-calc-row"><span class="caption">(-) Custo do produto</span><strong class="mini-result-base">—</strong></div>
                    <div class="mini-calc-row"><span class="caption">(-) Taxas variaveis base (20%)</span><strong class="mini-result-com">—</strong></div>
                    <div class="mini-calc-row"><span class="caption">(-) Embalagem estimada</span><strong class="mini-result-pack">—</strong></div>
                    <div class="mini-calc-row total"><span>Margem liquida estimada</span><strong class="mini-result-margem">—</strong></div>
                </div>
            </details>
        `
        : `
            <div class="pending-box">
                <strong>Cotacao pendente</strong>
                <span class="caption">Sem custo unitario e sem caixa master fechada, a margem ainda nao pode ser prometida.</span>
            </div>
        `;

    return `
        <article class="card product-entry product-${product.status}">
            <div class="product-visual">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                    onerror="this.onerror=null;this.src='${IMAGE_FALLBACK}'"
                >
            </div>
            <div class="product-content">
                <div class="product-top">
                    <div class="product-badges">
                        <span class="badge ${product.badgeClass}">${product.badge}</span>
                        <span class="meta-pill">${product.meta}</span>
                    </div>
                    <h4>${product.name}</h4>
                    <p class="caption product-subtitle">${product.subtitle}</p>
                </div>

                <div class="product-metric-grid">
                    ${buildMetric('Custo do produto', hasCosts ? formatCurrency(product.unitCost) : 'A confirmar')}
                    ${buildMetric('Embalagem estimada', packagingValue)}
                    ${buildMetric('Caixa master', formatUnits(product.boxQty))}
                    ${buildMetric('Investimento por caixa', formatCurrency(product.boxInvestment))}
                    ${buildMetric(product.marketContext, product.marketText)}
                    ${buildMetric('Preco alvo inicial', formatCurrency(product.targetPrice))}
                    ${buildMetric('Taxas variaveis base', '20%')}
                    ${buildMetric('Margem estimada', marginLabel, marginClass)}
                </div>

                <p class="product-footer-note">${product.note}</p>
                ${calcMarkup}
            </div>
        </article>
    `;
}

function getFeaturedProducts() {
    return (window.FEATURED_PRODUCTS || []).filter((item) => item.featuredHome);
}

function buildFeaturedMetric(label, value) {
    return `
        <div class="featured-metric">
            <span class="caption">${label}</span>
            <strong>${value}</strong>
        </div>
    `;
}

function buildFeaturedProductCard(product) {
    const marketValue = Number.isFinite(product.competitorPrice)
        ? formatCurrency(product.competitorPrice)
        : (product.marketRange || 'A confirmar');

    const boxValue = Number.isFinite(product.boxCost)
        ? formatCurrency(product.boxCost)
        : 'A confirmar';

    const buttonMarkup = product.hasCost
        ? `<button type="button" class="btn-primary featured-product-button" data-product-id="${product.id}">Testar na calculadora</button>`
        : `<button type="button" class="btn-secondary" disabled>Aguardando custo</button>`;

    return `
        <article class="card featured-product-card">
            <div class="featured-product-media">
                <img
                    src="${product.image || IMAGE_FALLBACK}"
                    alt="${product.title}"
                    onerror="this.onerror=null;this.src='${IMAGE_FALLBACK}'"
                >
            </div>
            <div class="featured-product-body">
                <div class="featured-product-top">
                    <div class="featured-product-badges">
                        <span class="badge ${product.nicheKey === 'eletronicos' ? 'badge-teal' : 'badge-pink'}">${product.niche}</span>
                        <span class="meta-pill">${product.code || product.id}</span>
                    </div>
                    <h4>${product.title}</h4>
                    <p class="caption featured-product-subtitle">${product.variant || product.category || 'Produto priorizado para teste.'}</p>
                </div>

                <div class="featured-metric-grid">
                    ${buildFeaturedMetric('Custo', product.hasCost ? formatCurrency(product.unitCost) : 'A confirmar')}
                    ${buildFeaturedMetric('Mercado', marketValue)}
                    ${buildFeaturedMetric('PCS/CX', formatUnits(product.pcsPerBox))}
                    ${buildFeaturedMetric('Caixa master', boxValue)}
                </div>

                <div class="featured-product-actions">
                    <p class="caption">${product.notes || 'Produto selecionado para explorar oferta, criativo e leitura de margem.'}</p>
                    ${buttonMarkup}
                </div>
            </div>
        </article>
    `;
}

function updateHomeProductSummary() {
    const totalEl = document.getElementById('home-total-count');
    const electronicsEl = document.getElementById('home-electronics-count');
    const houseEl = document.getElementById('home-house-count');
    const featuredEl = document.getElementById('home-featured-count');

    if (!totalEl || !electronicsEl || !houseEl || !featuredEl) return;

    const items = window.CATALOG_DATA?.items || [];
    const featured = getFeaturedProducts();

    totalEl.textContent = items.length;
    electronicsEl.textContent = items.filter((item) => item.nicheKey === 'eletronicos').length;
    houseEl.textContent = items.filter((item) => item.nicheKey === 'casa').length;
    featuredEl.textContent = featured.length;
}

function renderProducts() {
    const featuredContainer = document.getElementById('featured-products-grid');
    if (!featuredContainer) return;

    const featuredProducts = getFeaturedProducts();
    featuredContainer.innerHTML = featuredProducts.map(buildFeaturedProductCard).join('');
    updateHomeProductSummary();
}

function loadFeaturedProductIntoCalculator(productId) {
    const product = (window.FEATURED_PRODUCTS || []).find((item) => item.id === productId);
    if (!product || !product.hasCost) return;

    document.getElementById('calc2-ticket').value = product.suggestedPrice || product.competitorPrice || 0;
    document.getElementById('calc2-custo').value = product.unitCost || 0;
    document.getElementById('calc2-packaging').value = product.packaging ?? DEFAULT_PACKAGING;
    document.getElementById('calc2-freight').value = product.freight ?? 8;

    const selectedProductEl = document.getElementById('calc2-selected-product');
    if (selectedProductEl) {
        selectedProductEl.hidden = false;
        selectedProductEl.textContent = `Produto carregado: ${product.title}${product.code ? ` (${product.code})` : ''}`;
    }

    updateCalc2();
    scrollToSection('calculadora');
}

function updateCalc2() {
    const ticket = getNumericInputValue('calc2-ticket', 49);
    const custoP = getNumericInputValue('calc2-custo', 10);
    const packaging = getNumericInputValue('calc2-packaging', DEFAULT_PACKAGING);
    const freight = getNumericInputValue('calc2-freight', 8);
    const cpa = getNumericInputValue('calc2-cpa', 20);
    const targetMargin = getNumericInputValue('calc2-target-margin', 10) / 100;
    const rates = getVariableRates();

    document.getElementById('c2-pack-label').innerText = BRL.format(packaging);
    document.getElementById('c2-tiktok-label').innerText = `${(rates.tiktok * 100).toFixed(0)}%`;
    document.getElementById('c2-payment-label').innerText = `${(rates.payment * 100).toFixed(0)}%`;
    document.getElementById('c2-affiliate-label').innerText = `${(rates.affiliate * 100).toFixed(0)}%`;
    document.getElementById('c2-total-rate-note').innerText = `Preço - (produto + embalagem + frete + CPA) - TikTok ${(rates.tiktok * 100).toFixed(0)}% - pagamento ${(rates.payment * 100).toFixed(0)}% - afiliado ${(rates.affiliate * 100).toFixed(0)}%`;

    const directUnitCost = custoP + packaging + freight + cpa;
    const saleFeeUnit = ticket * rates.total;
    const unitProfit = ticket - directUnitCost - saleFeeUnit;
    const actualMargin = ticket > 0 ? unitProfit / ticket : 0;
    const recommendedPrice = (1 - rates.total - targetMargin) > 0
        ? directUnitCost / (1 - rates.total - targetMargin)
        : null;

    document.getElementById('c2-direct-unit').textContent = BRL.format(directUnitCost);
    document.getElementById('c2-fee-unit').textContent = BRL.format(saleFeeUnit);
    document.getElementById('c2-profit-unit').textContent = BRL.format(unitProfit);
    document.getElementById('c2-profit-unit').style.color = unitProfit > 0 ? '#00c853' : unitProfit === 0 ? '#ffab00' : '#ff4d4f';
    document.getElementById('c2-margin-real').textContent = `${(actualMargin * 100).toFixed(1)}%`;
    document.getElementById('c2-margin-real').style.color = actualMargin > 0.2 ? '#00c853' : actualMargin > 0.08 ? '#ffab00' : '#ff4d4f';
    document.getElementById('c2-recommended-price').textContent = recommendedPrice ? BRL.format(recommendedPrice) : 'Margem impossível';
    document.getElementById('c2-recommended-note').textContent = recommendedPrice
        ? `Para margem alvo de ${(targetMargin * 100).toFixed(1)}%.`
        : 'A soma de taxas e margem alvo ultrapassa o limite viável.';

    ['p', 'b', 'o'].forEach((scenarioId) => {
        const vendas = parseFloat(document.getElementById(`calc2-vendas-${scenarioId}`).value) || 0;
        const fat = vendas * ticket;
        const custoProd = vendas * custoP;
        const embalagem = vendas * packaging;
        const freteTotal = vendas * freight;
        const cpaTotal = vendas * cpa;
        const directTotal = custoProd + embalagem + freteTotal + cpaTotal;
        const tiktokFee = fat * rates.tiktok;
        const paymentFee = fat * rates.payment;
        const affiliateFee = fat * rates.affiliate;
        const totalFees = tiktokFee + paymentFee + affiliateFee;
        const productProfit = fat - directTotal - totalFees;
        const fmt = (value) => BRL.format(Math.abs(value));
        const fmtSigned = (value) => (value < 0 ? '- ' : '') + fmt(value);

        document.getElementById(`t-v-${scenarioId}`).textContent = vendas;
        document.getElementById(`t-price-${scenarioId}`).textContent = BRL.format(ticket);
        document.getElementById(`t-fat-${scenarioId}`).textContent = BRL.format(fat);
        document.getElementById(`t-direct-${scenarioId}`).textContent = '- ' + BRL.format(directTotal);
        document.getElementById(`t-cp-${scenarioId}`).textContent = '- ' + BRL.format(custoProd);
        document.getElementById(`t-emb-${scenarioId}`).textContent = '- ' + BRL.format(embalagem);
        document.getElementById(`t-freight-${scenarioId}`).textContent = '- ' + BRL.format(freteTotal);
        document.getElementById(`t-cpa-${scenarioId}`).textContent = '- ' + BRL.format(cpaTotal);
        document.getElementById(`t-fees-${scenarioId}`).textContent = '- ' + BRL.format(totalFees);
        document.getElementById(`t-tiktok-${scenarioId}`).textContent = '- ' + BRL.format(tiktokFee);
        document.getElementById(`t-payment-${scenarioId}`).textContent = '- ' + BRL.format(paymentFee);
        document.getElementById(`t-aff-${scenarioId}`).textContent = '- ' + BRL.format(affiliateFee);
        document.getElementById(`t-product-profit-${scenarioId}`).textContent = fmtSigned(productProfit);

        const resultEl = document.getElementById(`t-r-${scenarioId}`);
        resultEl.textContent = fmtSigned(productProfit);
        resultEl.style.color = productProfit > 0 ? '#00c853' : productProfit === 0 ? '#ffab00' : '#ff3d3d';
    });

}

function toggleCalcGroup(groupName, button) {
    const rows = document.querySelectorAll(`[data-calc-group="${groupName}"]`);
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;

    rows.forEach((row) => {
        row.classList.toggle('calc-row-hidden', !nextExpanded);
    });

    button.setAttribute('aria-expanded', String(nextExpanded));
    button.textContent = nextExpanded ? 'Ocultar detalhes' : 'Mostrar detalhes';
}

function calcMini(input) {
    const venda = parseFloat(input.value) || 0;
    const box = input.closest('.mini-calc');
    const baseCost = parseFloat(box.dataset.unitCost) || 0;
    const packaging = parseFloat(box.dataset.packaging) || DEFAULT_PACKAGING;
    const { commission, margin, pct } = computeMargin(venda, baseCost, packaging);

    box.querySelector('.mini-result-base').textContent = '- ' + formatCurrency(baseCost);
    box.querySelector('.mini-result-com').textContent = '- ' + formatCurrency(commission);
    box.querySelector('.mini-result-pack').textContent = '- ' + formatCurrency(packaging);

    const result = box.querySelector('.mini-result-margem');
    result.textContent = `${formatCurrency(margin)} (${pct.toFixed(1)}%)`;
    result.style.color = margin > 0 ? '#00c853' : '#ff3d3d';
}

function analyzeCapital() {
    const result = document.getElementById('gonogo-result');
    const content = document.getElementById('gonogo-content');
    const input = document.getElementById('capital-available');
    const capital = parseFloat(input?.value) || 0;
    const capitalEl = document.getElementById('gonogo-capital');
    const stockRoomEl = document.getElementById('gonogo-stock-room');
    const readinessEl = document.getElementById('gonogo-readiness');

    if (!capital) {
        result.classList.remove('visible');
        if (content) content.innerHTML = '';
        if (capitalEl) capitalEl.textContent = '—';
        if (stockRoomEl) {
            stockRoomEl.textContent = '—';
            stockRoomEl.style.color = '';
        }
        if (readinessEl) {
            readinessEl.textContent = '—';
            readinessEl.style.color = '';
        }
        return;
    }

    const stockRoom = capital - STARTUP_REFERENCE;
    const monthlyFixed = getCurrentMonthlyFixedReference();
    let title = '';
    let intro = '';
    let bullets = [];
    let tone = '#ff4d4f';
    let readiness = '';

    if (stockRoom < 1000) {
        title = 'Aguardar ou reduzir escopo';
        intro = 'Depois do compromisso inicial, sobra pouco ou nada para estoque. O risco de travar antes de validar produto campeão fica alto.';
        bullets = [
            'Rever o momento de entrada ou renegociar o ritmo do projeto',
            'Evitar começar com mix amplo ou itens de caixa master pesada',
            'Entrar agora só faria sentido com corte forte de escopo'
        ];
        tone = '#ff4d4f';
        readiness = 'No-go';
    } else if (stockRoom < 3000) {
        title = 'Go bem enxuto';
        intro = 'Dá para começar, mas com operação extremamente controlada e priorizando produtos leves de caixa e de leitura rápida.';
        bullets = [
            'Trabalhar 1–2 caixas leves e menos SKUs',
            'Priorizar validação rápida de criativo e oferta',
            'Evitar premium e evitar imobilizar caixa cedo demais'
        ];
        tone = '#ffab00';
        readiness = 'Go enxuto';
    } else if (stockRoom < 6000) {
        title = 'Go controlado';
        intro = 'Já existe fôlego para montar um mix inicial mais coerente e aprender o canal sem entrar totalmente espremido.';
        bullets = [
            'Mix leve a médio com margem mais respirável',
            'Espaço melhor para testar mais de uma família de produto',
            'Ainda pede disciplina forte na seleção do estoque inicial'
        ];
        tone = '#00f2ea';
        readiness = 'Go controlado';
    } else {
        title = 'Go forte';
        intro = 'O caixa já permite entrar com mais segurança, testar um mix melhor e absorver com mais tranquilidade a fase de validação.';
        bullets = [
            'Dá para combinar produtos leves com alguns tickets mais fortes',
            'Maior folga para estoque, criativo e ajustes do mês 1',
            'Melhor cenário para buscar produto campeão sem travar a operação cedo'
        ];
        tone = '#00c853';
        readiness = 'Go forte';
    }

    if (capitalEl) capitalEl.textContent = formatCurrency(capital);
    if (stockRoomEl) {
        stockRoomEl.textContent = formatCurrency(stockRoom);
        stockRoomEl.style.color = stockRoom >= 0 ? '#00f2ea' : '#ff4d4f';
    }
    if (readinessEl) {
        readinessEl.textContent = readiness;
        readinessEl.style.color = tone;
    }

    content.innerHTML = `
        <h3 style="margin-bottom: 12px; color: ${tone};">${title}</h3>
        <p class="caption">${intro}</p>
        <ul class="caption bullet-list" style="margin-top: 8px;">
            ${bullets.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <div class="alert" style="margin-top: 18px;">
            <p style="margin: 0;">Leitura de referência: <strong>${formatCurrency(capital)}</strong> informado agora, com <strong>${formatCurrency(stockRoom)}</strong> estimados sobrando para estoque depois de <strong>${formatCurrency(STARTUP_REFERENCE)}</strong> de compromisso inicial. No modelo atual, a sustentação fixa mensal fica em torno de <strong>${formatCurrency(monthlyFixed)}</strong>, antes do tráfego variável.</p>
        </div>
    `;
    result.classList.add('visible');
}

function toggleCheck(el) {
    el.classList.toggle('done');
    updateCheckCount();
}

function updateCheckCount() {
    const done = document.querySelectorAll('.checklist-item.done').length;
    const countEl = document.getElementById('check-count');
    if (countEl) countEl.textContent = done;
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCalc2();
    updateCheckCount();

    document.getElementById('featured-products-grid')?.addEventListener('click', (event) => {
        const button = event.target.closest('.featured-product-button');
        if (!button) return;
        loadFeaturedProductIntoCalculator(button.dataset.productId);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }
    });
});
