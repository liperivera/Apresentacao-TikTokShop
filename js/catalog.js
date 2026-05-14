const catalogSections = document.querySelectorAll('section');
const catalogNavItems = Array.from(document.querySelectorAll('.sidebar-item'));
const catalogScrollItems = catalogNavItems.filter((item) => item.dataset.target);

const CATALOG_BRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const CATALOG_INT = new Intl.NumberFormat('pt-BR');

const CATALOG_IMAGE_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22280%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23181818%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23666666%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2220%22%20dy%3D%22.3em%22%3EImagem%20indisponivel%3C%2Ftext%3E%3C%2Fsvg%3E";

const catalogState = {
    search: '',
    niche: 'all',
    category: 'all',
    status: 'all',
    availability: 'all',
    boxBand: 'all',
    sort: 'alpha',
    selectedProductId: null
};

const catalogObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        catalogScrollItems.forEach((item) => {
            item.classList.toggle('active', item.dataset.target === entry.target.id);
        });
    });
}, { root: null, rootMargin: '0px', threshold: 0.35 });

catalogSections.forEach((section) => catalogObserver.observe(section));

catalogNavItems.forEach((item) => {
    item.addEventListener('click', () => {
        const href = item.dataset.href;
        const isMobileNav = window.innerWidth < 768;

        if (href) {
            if (isMobileNav) closeCatalogMobileMenu();
            window.location.href = href;
            return;
        }

        const target = item.dataset.target;
        if (!target) return;

        const element = document.getElementById(target);
        if (!element) return;

        const offset = isMobileNav ? 72 : 16;

        window.scrollTo({
            top: element.offsetTop - offset,
            behavior: 'smooth'
        });

        if (isMobileNav) {
            closeCatalogMobileMenu();
        }
    });
});

function closeCatalogMobileMenu() {
    document.querySelector('.sidebar')?.classList.remove('mobile-open');
    document.querySelector('.mobile-overlay')?.classList.remove('visible');
    document.body.classList.remove('menu-open');
}

function toggleMobileMenu() {
    document.querySelector('.sidebar')?.classList.toggle('mobile-open');
    document.querySelector('.mobile-overlay')?.classList.toggle('visible');
    document.body.classList.toggle('menu-open');
}

function normalizeText(value) {
    return (value || '')
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function formatCurrency(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return 'A confirmar';
    }
    return CATALOG_BRL.format(Number(value));
}

function formatInteger(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return 'A confirmar';
    }
    return CATALOG_INT.format(Number(value));
}

function parseMarketRangeAverage(text) {
    if (!text) return null;
    const matches = [...String(text).matchAll(/(\d+[.,]?\d*)/g)]
        .map((match) => Number(match[1].replace('.', '').replace(',', '.')))
        .filter((value) => Number.isFinite(value));

    if (!matches.length) return null;
    if (matches.length === 1) return matches[0];
    return matches.reduce((acc, value) => acc + value, 0) / matches.length;
}

function getDefaultSalePrice(item) {
    if (Number.isFinite(item.suggestedPrice) && item.suggestedPrice > 0) {
        return Number(item.suggestedPrice.toFixed(2));
    }

    if (Number.isFinite(item.competitorPrice) && item.competitorPrice > 0) {
        return Number(item.competitorPrice.toFixed(2));
    }

    const marketAverage = parseMarketRangeAverage(item.marketRange || item.trendLabel);
    if (Number.isFinite(marketAverage) && marketAverage > 0) {
        return Number(marketAverage.toFixed(2));
    }

    if (Number.isFinite(item.unitCost)) {
        const packaging = 2;
        const feeRate = 0.32;
        const marginTarget = 0.2;
        const denominator = 1 - feeRate - marginTarget;
        if (denominator > 0) {
            return Number(((item.unitCost + packaging) / denominator).toFixed(2));
        }
        return Number((item.unitCost * 2.2).toFixed(2));
    }

    return 0;
}

function getBoxBand(item) {
    if (!Number.isFinite(item.boxCost)) return 'pending';
    if (item.boxCost <= 300) return 'light';
    if (item.boxCost <= 1000) return 'mid';
    return 'high';
}

function getStatusBadgeClass(item) {
    if (item.statusKey === 'cotacao-pendente') return 'badge-gray';
    if (item.statusKey === 'prioridade-b') return 'badge-yellow';
    return 'badge-green';
}

function getNicheBadgeClass(item) {
    return item.nicheKey === 'eletronicos' ? 'badge-teal' : 'badge-pink';
}

function buildSelectOptions(selectId, values, defaultLabel) {
    const select = document.getElementById(selectId);
    if (!select) return;

    const options = [`<option value="all">${defaultLabel}</option>`];
    values.forEach((value) => {
        options.push(`<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`);
    });
    select.innerHTML = options.join('');
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function populateCatalogFilters() {
    const items = window.CATALOG_DATA.items;

    buildSelectOptions(
        'filter-niche',
        [...new Set(items.map((item) => item.niche))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
        'Todos'
    );

    buildSelectOptions(
        'filter-category',
        [...new Set(items.map((item) => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
        'Todas'
    );

    buildSelectOptions(
        'filter-status',
        [...new Set(items.map((item) => item.statusLabel).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
        'Todas'
    );
}

function updateCatalogSummary() {
    const items = window.CATALOG_DATA.items;
    const summary = {
        total: items.length,
        electronics: items.filter((item) => item.nicheKey === 'eletronicos').length,
        house: items.filter((item) => item.nicheKey === 'casa').length,
        withCost: items.filter((item) => item.hasCost).length,
        pending: items.filter((item) => !item.hasCost).length
    };

    document.getElementById('catalog-total-count').textContent = formatInteger(summary.total);
    document.getElementById('catalog-electronics-count').textContent = formatInteger(summary.electronics);
    document.getElementById('catalog-house-count').textContent = formatInteger(summary.house);
    document.getElementById('catalog-with-cost-count').textContent = formatInteger(summary.withCost);
    document.getElementById('catalog-pending-count').textContent = formatInteger(summary.pending);
}

function getFilteredItems() {
    const term = normalizeText(catalogState.search);

    const filtered = window.CATALOG_DATA.items.filter((item) => {
        const searchBlob = normalizeText([
            item.title,
            item.variant,
            item.code,
            item.category,
            item.notes
        ].join(' '));

        if (term && !searchBlob.includes(term)) return false;
        if (catalogState.niche !== 'all' && item.niche !== catalogState.niche) return false;
        if (catalogState.category !== 'all' && item.category !== catalogState.category) return false;
        if (catalogState.status !== 'all' && item.statusLabel !== catalogState.status) return false;
        if (catalogState.availability === 'with-cost' && !item.hasCost) return false;
        if (catalogState.availability === 'pending' && item.hasCost) return false;
        if (catalogState.boxBand !== 'all' && getBoxBand(item) !== catalogState.boxBand) return false;

        return true;
    });

    filtered.sort((a, b) => {
        switch (catalogState.sort) {
        case 'unit-asc':
            return (a.unitCost ?? Number.POSITIVE_INFINITY) - (b.unitCost ?? Number.POSITIVE_INFINITY)
                || a.title.localeCompare(b.title, 'pt-BR');
        case 'box-asc':
            return (a.boxCost ?? Number.POSITIVE_INFINITY) - (b.boxCost ?? Number.POSITIVE_INFINITY)
                || a.title.localeCompare(b.title, 'pt-BR');
        case 'box-desc':
            return (b.boxCost ?? Number.NEGATIVE_INFINITY) - (a.boxCost ?? Number.NEGATIVE_INFINITY)
                || a.title.localeCompare(b.title, 'pt-BR');
        case 'orders-desc':
            return (b.orders ?? Number.NEGATIVE_INFINITY) - (a.orders ?? Number.NEGATIVE_INFINITY)
                || a.title.localeCompare(b.title, 'pt-BR');
        default:
            return a.title.localeCompare(b.title, 'pt-BR');
        }
    });

    return filtered;
}

function buildMetric(label, value) {
    return `
        <div class="catalog-metric">
            <span class="caption">${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
        </div>
    `;
}

function buildCatalogCard(item) {
    const subtitle = item.variant || item.category || 'Sem observação complementar';
    const demandLabel = item.featured
        ? 'Shortlist atual'
        : (Number.isFinite(item.orders) ? `${formatInteger(item.orders)} pedidos` : 'Sem leitura externa');
    const demandCaption = item.featured
        ? 'Leitura do projeto'
        : (Number.isFinite(item.orders) ? 'Demanda observada' : 'Leitura de mercado');
    const marketLabel = item.marketRange || 'Sem faixa externa';
    const competitorLabel = Number.isFinite(item.competitorPrice)
        ? formatCurrency(item.competitorPrice)
        : marketLabel;
    const selectedClass = item.id === catalogState.selectedProductId ? ' catalog-card-selected' : '';

    return `
        <article class="card catalog-card${selectedClass}">
            <div class="catalog-card-media">
                <img
                    src="${escapeHtml(item.image || CATALOG_IMAGE_FALLBACK)}"
                    alt="${escapeHtml(item.title)}"
                    onerror="this.onerror=null;this.src='${CATALOG_IMAGE_FALLBACK}'"
                >
            </div>
            <div class="catalog-card-body">
                <div class="catalog-card-top">
                    <div class="catalog-badge-row">
                        <span class="badge ${getNicheBadgeClass(item)}">${escapeHtml(item.niche)}</span>
                        <span class="badge ${getStatusBadgeClass(item)}">${escapeHtml(item.statusLabel)}</span>
                        <span class="meta-pill">Ref. ${escapeHtml(item.code || item.id)}</span>
                    </div>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p class="caption catalog-card-subtitle">${escapeHtml(subtitle)}</p>
                </div>

                <div class="catalog-metric-grid">
                    ${buildMetric('Custo unitário', formatCurrency(item.unitCost))}
                    ${buildMetric('Preço mercado', competitorLabel)}
                    ${buildMetric('PCS/CX', Number.isFinite(item.pcsPerBox) ? `${formatInteger(item.pcsPerBox)} un` : 'A confirmar')}
                    ${buildMetric('Caixa master', formatCurrency(item.boxCost))}
                </div>

                <div class="catalog-inline-meta">
                    <span class="meta-pill">${escapeHtml(item.category || 'Categoria a revisar')}</span>
                    <span class="meta-pill">${escapeHtml(demandLabel)}</span>
                </div>

                <div class="catalog-card-actions">
                    <button type="button" class="btn-secondary catalog-use-button" data-product-id="${escapeHtml(item.id)}">Usar na calculadora</button>
                </div>

                <details class="catalog-details">
                    <summary>Ver detalhes</summary>
                    <div class="catalog-details-grid">
                        <div>
                            <span class="caption">Código</span>
                            <strong>${escapeHtml(item.code || item.id)}</strong>
                        </div>
                        <div>
                            <span class="caption">Leitura</span>
                            <strong>${escapeHtml(item.statusLabel)}</strong>
                        </div>
                        <div>
                            <span class="caption">Nicho</span>
                            <strong>${escapeHtml(item.niche)}</strong>
                        </div>
                        <div>
                            <span class="caption">Faixa observada</span>
                            <strong>${escapeHtml(item.marketRange || 'Sem faixa externa')}</strong>
                        </div>
                        <div>
                            <span class="caption">${demandCaption}</span>
                            <strong>${escapeHtml(demandLabel)}</strong>
                        </div>
                    </div>
                    <p class="caption catalog-notes">${escapeHtml(item.notes || 'Sem observação complementar.')}</p>
                </details>
            </div>
        </article>
    `;
}

function renderActiveFilters(filteredItems) {
    const activeFilters = [];
    const activeBoxMap = {
        light: 'Caixa até R$ 300',
        mid: 'Caixa R$ 301 a R$ 1.000',
        high: 'Caixa acima de R$ 1.000',
        pending: 'Caixa a confirmar'
    };

    if (catalogState.search) activeFilters.push(`Busca: ${catalogState.search}`);
    if (catalogState.niche !== 'all') activeFilters.push(catalogState.niche);
    if (catalogState.category !== 'all') activeFilters.push(catalogState.category);
    if (catalogState.status !== 'all') activeFilters.push(catalogState.status);
    if (catalogState.availability === 'with-cost') activeFilters.push('Com custo fechado');
    if (catalogState.availability === 'pending') activeFilters.push('Cotação pendente');
    if (catalogState.boxBand !== 'all') activeFilters.push(activeBoxMap[catalogState.boxBand]);

    const container = document.getElementById('catalog-active-filters');
    if (!activeFilters.length) {
        container.innerHTML = `<span class="caption">Sem filtros ativos — mostrando ${formatInteger(filteredItems.length)} itens.</span>`;
        return;
    }

    container.innerHTML = activeFilters
        .map((label) => `<span class="filter-pill">${escapeHtml(label)}</span>`)
        .join('');
}

function renderCatalog() {
    const filteredItems = getFilteredItems();
    const grid = document.getElementById('catalog-grid');
    const emptyState = document.getElementById('catalog-empty-state');
    document.getElementById('catalog-results-count').textContent = formatInteger(filteredItems.length);

    renderActiveFilters(filteredItems);

    if (!filteredItems.length) {
        grid.innerHTML = '';
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filteredItems.map(buildCatalogCard).join('');
}

function getSelectedCatalogProduct() {
    return window.CATALOG_DATA.items.find((item) => item.id === catalogState.selectedProductId) || null;
}

function updatePricingCalculator() {
    const product = getSelectedCatalogProduct();
    const titleEl = document.getElementById('pricing-product-title');
    const metaEl = document.getElementById('pricing-product-meta');
    const codeEl = document.getElementById('pricing-product-code');
    const boxEl = document.getElementById('pricing-product-box');
    const unitCostEl = document.getElementById('pricing-unit-cost');
    const boxCostEl = document.getElementById('pricing-box-cost');
    const marginValueEl = document.getElementById('pricing-margin-value');
    const marginPctEl = document.getElementById('pricing-margin-pct');
    const breakEvenEl = document.getElementById('pricing-break-even');
    const targetPriceEl = document.getElementById('pricing-target-price');
    const noteEl = document.getElementById('pricing-note');

    const salePrice = parseFloat(document.getElementById('pricing-sale-price').value) || 0;
    const packaging = parseFloat(document.getElementById('pricing-packaging').value) || 0;
    const feeRatePct = parseFloat(document.getElementById('pricing-fee-rate').value) || 0;
    const targetMarginPct = parseFloat(document.getElementById('pricing-target-margin').value) || 0;
    const feeRate = feeRatePct / 100;
    const targetMargin = targetMarginPct / 100;

    if (!product) {
        titleEl.textContent = 'Selecione um produto do catálogo';
        metaEl.textContent = 'Use o botão “Usar na calculadora” em qualquer card para trazer o item para cá.';
        codeEl.textContent = 'Ref. —';
        boxEl.textContent = 'Caixa —';
        unitCostEl.textContent = 'A confirmar';
        boxCostEl.textContent = 'A confirmar';
        marginValueEl.textContent = '—';
        marginPctEl.textContent = '—';
        breakEvenEl.textContent = '—';
        targetPriceEl.textContent = '—';
        noteEl.innerHTML = '<p style="margin: 0;">A conta considera custo do produto + embalagem + taxa total do canal. Para produtos sem custo fechado, a simulação fica bloqueada.</p>';
        return;
    }

    titleEl.textContent = product.title;
    metaEl.textContent = product.variant || product.category || 'Sem complemento de categoria';
    codeEl.textContent = `Ref. ${product.code || product.id}`;
    boxEl.textContent = Number.isFinite(product.pcsPerBox) ? `Caixa ${formatInteger(product.pcsPerBox)} un` : 'Caixa a confirmar';
    unitCostEl.textContent = formatCurrency(product.unitCost);
    boxCostEl.textContent = formatCurrency(product.boxCost);

    if (!product.hasCost || !Number.isFinite(product.unitCost)) {
        marginValueEl.textContent = 'Cotação pendente';
        marginPctEl.textContent = '—';
        breakEvenEl.textContent = '—';
        targetPriceEl.textContent = '—';
        noteEl.innerHTML = '<p style="margin: 0;">Esse produto ainda está sem custo fechado. Assim que a cotação entrar, a calculadora passa a funcionar normalmente.</p>';
        return;
    }

    const unitCost = product.unitCost;
    const feeValue = salePrice * feeRate;
    const marginValue = salePrice - unitCost - packaging - feeValue;
    const marginPct = salePrice > 0 ? (marginValue / salePrice) * 100 : 0;
    const breakEvenDenominator = 1 - feeRate;
    const breakEven = breakEvenDenominator > 0 ? (unitCost + packaging) / breakEvenDenominator : null;
    const targetDenominator = 1 - feeRate - targetMargin;
    const targetPrice = targetDenominator > 0 ? (unitCost + packaging) / targetDenominator : null;

    marginValueEl.textContent = formatCurrency(marginValue);
    marginValueEl.style.color = marginValue > 0 ? '#00c853' : '#ff4d4f';
    marginPctEl.textContent = `${marginPct.toFixed(1)}%`;
    marginPctEl.style.color = marginPct >= 20 ? '#00c853' : marginPct >= 10 ? '#ffab00' : '#ff4d4f';
    breakEvenEl.textContent = breakEven ? formatCurrency(breakEven) : '—';
    targetPriceEl.textContent = targetPrice ? formatCurrency(targetPrice) : '—';

    noteEl.innerHTML = `<p style="margin: 0;">Conta atual: custo do produto <strong>${formatCurrency(unitCost)}</strong> + embalagem <strong>${formatCurrency(packaging)}</strong> + taxa total do canal <strong>${feeRatePct.toFixed(1)}%</strong>.</p>`;
}

function selectCatalogProduct(productId, resetSalePrice = true) {
    const product = window.CATALOG_DATA.items.find((item) => item.id === productId);
    if (!product) return;

    catalogState.selectedProductId = productId;
    if (resetSalePrice) {
        document.getElementById('pricing-sale-price').value = getDefaultSalePrice(product);
    }
    updatePricingCalculator();
    renderCatalog();
}

function bindCatalogFilters() {
    const bindings = [
        ['filter-search', 'search'],
        ['filter-niche', 'niche'],
        ['filter-category', 'category'],
        ['filter-status', 'status'],
        ['filter-availability', 'availability'],
        ['filter-box-band', 'boxBand'],
        ['filter-sort', 'sort']
    ];

    bindings.forEach(([id, key]) => {
        const element = document.getElementById(id);
        const eventName = id === 'filter-search' ? 'input' : 'change';

        element.addEventListener(eventName, () => {
            catalogState[key] = element.value;
            renderCatalog();
        });
    });

    document.getElementById('catalog-reset').addEventListener('click', () => {
        catalogState.search = '';
        catalogState.niche = 'all';
        catalogState.category = 'all';
        catalogState.status = 'all';
        catalogState.availability = 'all';
        catalogState.boxBand = 'all';
        catalogState.sort = 'alpha';

        document.getElementById('filter-search').value = '';
        document.getElementById('filter-niche').value = 'all';
        document.getElementById('filter-category').value = 'all';
        document.getElementById('filter-status').value = 'all';
        document.getElementById('filter-availability').value = 'all';
        document.getElementById('filter-box-band').value = 'all';
        document.getElementById('filter-sort').value = 'alpha';

        renderCatalog();
    });
}

function bindPricingCalculator() {
    ['pricing-sale-price', 'pricing-packaging', 'pricing-fee-rate', 'pricing-target-margin'].forEach((id) => {
        document.getElementById(id).addEventListener('input', () => updatePricingCalculator());
    });

    document.getElementById('catalog-grid').addEventListener('click', (event) => {
        const button = event.target.closest('.catalog-use-button');
        if (!button) return;
        selectCatalogProduct(button.dataset.productId);
        document.getElementById('catalogo-calculadora').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateCatalogSummary();
    populateCatalogFilters();
    bindCatalogFilters();
    bindPricingCalculator();
    const defaultProduct = window.CATALOG_DATA.items.find((item) => item.hasCost) || window.CATALOG_DATA.items[0] || null;
    if (defaultProduct) {
        catalogState.selectedProductId = defaultProduct.id;
        document.getElementById('pricing-sale-price').value = getDefaultSalePrice(defaultProduct);
    }
    updatePricingCalculator();
    renderCatalog();

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeCatalogMobileMenu();
        }
    });
});
