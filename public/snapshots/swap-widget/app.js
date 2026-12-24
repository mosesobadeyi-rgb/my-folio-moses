/* ==========================================================================
   Swap · Buy · Stake — Interactive Logic & Motion Engine
   ========================================================================== */

(() => {
  'use strict';

  // -------------------------------------------------------------------------
  // Token Catalog (Exact default prices so 1.55 ETH = $5,499 & 1 ETH = 4393.47 AIOZ)
  // -------------------------------------------------------------------------
  const TOKENS = {
    ETH: {
      symbol: 'ETH',
      name: 'Ethereum',
      price: 3547.7419,
      balance: 4.32,
      staked: 0,
      change24h: +2.84,
      apy: 4.2,
      validator: 'Lido · Auto',
      stakeable: true,
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L6.2 12.1L12 15.5L17.8 12.1L12 2.5Z" fill="#171b2d"/>
        <path d="M12 2.5V15.5L17.8 12.1L12 2.5Z" fill="#3a415c"/>
        <path d="M12 16.9L6.2 13.5L12 21.5L17.8 13.5L12 16.9Z" fill="#171b2d"/>
        <path d="M12 16.9V21.5L17.8 13.5L12 16.9Z" fill="#4f5672"/>
      </svg>`
    },
    AIOZ: {
      symbol: 'AIOZ',
      name: 'AIOZ Network',
      price: 3547.7419 / 4393.47,
      balance: 0,
      staked: 0,
      change24h: +6.12,
      apy: 11.4,
      validator: 'AIOZ Core',
      stakeable: true,
      icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="12.2" stroke="#171b2d" stroke-width="1.9" fill="#ffffff"/>
        <path d="M10 18.8L15.4 8.8L17.4 18.8" stroke="#171b2d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.7 15.6H16.5" stroke="#171b2d" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    },
    USDC: {
      symbol: 'USDC',
      name: 'USD Coin',
      price: 1.0,
      balance: 2450.0,
      staked: 0,
      change24h: +0.01,
      apy: 5.1,
      validator: 'Aave V3',
      stakeable: true,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#2775CA"/>
        <text x="14" y="18.5" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700">$</text>
      </svg>`
    },
    SOL: {
      symbol: 'SOL',
      name: 'Solana',
      price: 194.60,
      balance: 18.5,
      staked: 0,
      change24h: +4.45,
      apy: 7.2,
      validator: 'Jito · MEV',
      stakeable: true,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#14151f"/>
        <path d="M8.5 10.5H18.5L20 8.8H10L8.5 10.5Z" fill="#00FFA3"/>
        <path d="M8.5 14.8H18.5L20 13.1H10L8.5 14.8Z" fill="#8C7CFF"/>
        <path d="M10 19.1H20L18.5 17.4H8.5L10 19.1Z" fill="#03E1FF"/>
      </svg>`
    },
    WBTC: {
      symbol: 'WBTC',
      name: 'Wrapped Bitcoin',
      price: 96420.0,
      balance: 0.12,
      staked: 0,
      change24h: +1.92,
      apy: 0,
      validator: '—',
      stakeable: false,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#F7931A"/>
        <text x="14" y="18.8" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">₿</text>
      </svg>`
    },
    UNI: {
      symbol: 'UNI',
      name: 'Uniswap',
      price: 11.85,
      balance: 120.0,
      staked: 0,
      change24h: -1.24,
      apy: 0,
      validator: '—',
      stakeable: false,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#FF007A"/>
        <path d="M10 17.5C10 13.5 12.2 10 17.5 9.5C16.5 12.8 17.8 15 17.8 17.5C17.8 19 15.8 19.8 13.9 19.8C11.8 19.8 10 18.8 10 17.5Z" fill="#ffffff"/>
      </svg>`
    },
    ARB: {
      symbol: 'ARB',
      name: 'Arbitrum',
      price: 0.94,
      balance: 850.0,
      staked: 0,
      change24h: +3.18,
      apy: 0,
      validator: '—',
      stakeable: false,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#213147"/>
        <path d="M14 7L8.5 19H11.5L14 13.2L16.5 19H19.5L14 7Z" fill="#28A0F0"/>
      </svg>`
    },
    LINK: {
      symbol: 'LINK',
      name: 'Chainlink',
      price: 18.40,
      balance: 45.0,
      staked: 0,
      change24h: -0.65,
      apy: 4.75,
      validator: 'Chainlink v0.2',
      stakeable: true,
      icon: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" fill="#2A5ADA"/>
        <polygon points="14,7.5 19.5,10.7 19.5,17.3 14,20.5 8.5,17.3 8.5,10.7" stroke="#ffffff" stroke-width="2.1" fill="none"/>
      </svg>`
    }
  };

  const FEE_TIERS = {
    Slow: { label: 'Slow', eta: '~45 sec', gwei: '14 gwei', usd: 1.15 },
    Standard: { label: 'Standard', eta: '~18 sec', gwei: '22 gwei', usd: 2.30 },
    Fast: { label: 'Fast', eta: '~6 sec', gwei: '31 gwei', usd: 3.85 },
    Instant: { label: 'Instant', eta: '~2 sec', gwei: '48 gwei', usd: 6.40 }
  };

  const PAYMENT_METHODS = [
    { id: 'Apple Pay', label: 'Apple Pay', sub: 'Instant · 0% fee', feePct: 0 },
    { id: 'Debit Card', label: 'Debit Card', sub: 'Visa / Mastercard · 1.5% fee', feePct: 0.015 },
    { id: 'Bank Transfer', label: 'Bank Transfer', sub: 'ACH / SEPA · 0% fee', feePct: 0 }
  ];

  const LOCK_PERIODS = [
    { id: 'Flexible', label: 'Flexible', sub: 'Unstake anytime', bonusApy: 0 },
    { id: '30 Days', label: '30 Days', sub: 'Boosted yield', bonusApy: 0.8 },
    { id: '90 Days', label: '90 Days', sub: 'Higher yield', bonusApy: 1.9 },
    { id: '180 Days', label: '180 Days', sub: 'Maximum yield', bonusApy: 3.2 }
  ];

  // -------------------------------------------------------------------------
  // App State
  // -------------------------------------------------------------------------
  const state = {
    tab: 'swap',
    fromToken: 'ETH',
    toToken: 'AIOZ',
    fromAmount: 1.55,
    rateInverted: false,
    slippage: 1,
    fee: 'Fast',

    buyUsd: 500,
    buyToken: 'ETH',
    paymentMethod: 'Apple Pay',

    stakeToken: 'ETH',
    stakeAmount: 2.0,
    lockPeriod: 'Flexible',

    activeSheet: null,
    tokenPickerTarget: null, // 'from' | 'to' | 'buy' | 'stake'
    soundEnabled: true,
    isFlipped: false,
    activities: []
  };

  // -------------------------------------------------------------------------
  // Tactile Web Audio Micro-Sounds
  // -------------------------------------------------------------------------
  let audioCtx = null;

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'tap') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'flip') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === 'sheet') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.07);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.085);
      } else if (type === 'success') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'sine';
          o.connect(g);
          g.connect(audioCtx.destination);
          const t = now + i * 0.075;
          o.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.055, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          o.start(t);
          o.stop(t + 0.3);
        });
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
      }
    } catch (_) {
      // Ignore audio failures gracefully
    }
  }

  // -------------------------------------------------------------------------
  // Formatting Helpers
  // -------------------------------------------------------------------------
  function parseLocaleNumber(str) {
    if (!str) return 0;
    const cleaned = String(str).replace(/\s/g, '').replace(',', '.').replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    const normalized = parts.length > 1 ? parts[0] + '.' + parts.slice(1).join('') : cleaned;
    const num = parseFloat(normalized);
    return Number.isFinite(num) ? num : 0;
  }

  function formatCrypto(num, maxDecimals = 4, useComma = false) {
    if (!num || num === 0) return '0';
    let dec = maxDecimals;
    if (num >= 1000) dec = Math.min(2, maxDecimals);
    else if (num >= 10) dec = Math.min(2, maxDecimals);
    else if (num >= 1) dec = Math.min(4, maxDecimals);
    else dec = Math.min(6, maxDecimals);

    const fixed = Number(num.toFixed(dec));
    let str = fixed.toString();
    if (num >= 100 && !str.includes('.')) {
      str = num.toFixed(2);
    }
    if (useComma) str = str.replace('.', ',');
    return str;
  }

  function formatUsd(num) {
    if (!num || num <= 0) return '$0';
    if (num >= 100) {
      return '$' + Math.round(num).toLocaleString('en-US');
    }
    if (num >= 1) {
      return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '$' + num.toFixed(2);
  }

  function formatBalance(num) {
    if (!num || num <= 0.000001) return 'You have none';
    const rounded = num >= 100 ? num.toLocaleString('en-US', { maximumFractionDigits: 2 }) : Number(num.toFixed(4)).toString();
    return `You have ${rounded}`;
  }

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const widgetShell = $('widgetShell');
  const tabIndicator = $('tabIndicator');
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = {
    swap: $('panel-swap'),
    buy: $('panel-buy'),
    stake: $('panel-stake')
  };

  // Swap elements
  const fromCard = $('fromCard');
  const toCard = $('toCard');
  const fromAmountInput = $('fromAmount');
  const toAmountInput = $('toAmount');
  const fromUsdEl = $('fromUsd');
  const toUsdEl = $('toUsd');
  const fromTokenBtn = $('fromTokenBtn');
  const toTokenBtn = $('toTokenBtn');
  const fromTokenIcon = $('fromTokenIcon');
  const toTokenIcon = $('toTokenIcon');
  const fromTokenSymbol = $('fromTokenSymbol');
  const toTokenSymbol = $('toTokenSymbol');
  const fromBalanceBtn = $('fromBalanceBtn');
  const fromBalanceText = $('fromBalanceText');
  const toBalanceText = $('toBalanceText');
  const flipBtn = $('flipBtn');
  const rateBtn = $('rateBtn');
  const rateText = $('rateText');
  const slippageBtn = $('slippageBtn');
  const slippageValue = $('slippageValue');
  const feeBtn = $('feeBtn');
  const feeValue = $('feeValue');
  const swapCta = $('swapCta');
  const swapCtaLabel = $('swapCtaLabel');

  // Buy elements
  const buyAmountInput = $('buyAmount');
  const buyReceivePreview = $('buyReceivePreview');
  const buyPresets = Array.from(document.querySelectorAll('.preset-chip'));
  const buyTokenOutput = $('buyTokenOutput');
  const buyTokenBtn = $('buyTokenBtn');
  const buyTokenIcon = $('buyTokenIcon');
  const buyTokenSymbol = $('buyTokenSymbol');
  const buyTokenBalance = $('buyTokenBalance');
  const paymentMethodBtn = $('paymentMethodBtn');
  const paymentMethodValue = $('paymentMethodValue');
  const buyFeeValue = $('buyFeeValue');
  const buyCta = $('buyCta');
  const buyCtaLabel = $('buyCtaLabel');

  // Stake elements
  const stakeCard = $('stakeCard');
  const stakeAmountInput = $('stakeAmount');
  const stakeUsdEl = $('stakeUsd');
  const stakeTokenBtn = $('stakeTokenBtn');
  const stakeTokenIcon = $('stakeTokenIcon');
  const stakeTokenSymbol = $('stakeTokenSymbol');
  const stakeBalanceBtn = $('stakeBalanceBtn');
  const stakeBalanceText = $('stakeBalanceText');
  const stakeApyBadge = $('stakeApyBadge');
  const stakeYearlyReward = $('stakeYearlyReward');
  const stakeCurrentStaked = $('stakeCurrentStaked');
  const lockPeriodBtn = $('lockPeriodBtn');
  const lockPeriodValue = $('lockPeriodValue');
  const stakeValidatorValue = $('stakeValidatorValue');
  const stakeCta = $('stakeCta');
  const stakeCtaLabel = $('stakeCtaLabel');

  // Sheets & Utilities
  const sheetBackdrop = $('sheetBackdrop');
  const tokenSheet = $('tokenSheet');
  const tokenSearchInput = $('tokenSearchInput');
  const popularTokenChips = $('popularTokenChips');
  const tokenList = $('tokenList');
  const slippageSheet = $('slippageSheet');
  const slippageOptions = Array.from(document.querySelectorAll('#slippageOptions .option-pill'));
  const customSlippageInput = $('customSlippageInput');
  const slippageNote = $('slippageNote');
  const feeSheet = $('feeSheet');
  const feeOptions = Array.from(document.querySelectorAll('#feeList .fee-option'));
  const choiceSheet = $('choiceSheet');
  const choiceSheetTitle = $('choiceSheetTitle');
  const choiceList = $('choiceList');
  const confirmSheet = $('confirmSheet');
  const confirmTitle = $('confirmTitle');
  const confirmBody = $('confirmBody');
  const toastEl = $('toast');
  const confettiCanvas = $('confettiCanvas');

  // -------------------------------------------------------------------------
  // Toast Helper
  // -------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // -------------------------------------------------------------------------
  // Tab Switching (Spring Pill Indicator)
  // -------------------------------------------------------------------------
  const TAB_ORDER = ['swap', 'buy', 'stake'];

  function setTab(tabName) {
    if (state.tab === tabName) return;
    state.tab = tabName;
    playSound('tap');

    const idx = TAB_ORDER.indexOf(tabName);
    tabIndicator.style.transform = `translateX(${idx * 100}%)`;

    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    Object.entries(panels).forEach(([key, el]) => {
      el.classList.toggle('active', key === tabName);
    });

    closeSheet();
    renderAll();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // -------------------------------------------------------------------------
  // Render Swap Panel
  // -------------------------------------------------------------------------
  function renderSwap(skipFromInput = false, skipToInput = false) {
    const fromTok = TOKENS[state.fromToken];
    const toTok = TOKENS[state.toToken];
    const rate = fromTok.price / toTok.price;
    const toAmt = state.fromAmount * rate;

    fromTokenIcon.innerHTML = fromTok.icon;
    toTokenIcon.innerHTML = toTok.icon;
    fromTokenSymbol.textContent = fromTok.symbol;
    toTokenSymbol.textContent = toTok.symbol;

    if (!skipFromInput) {
      fromAmountInput.value = state.fromAmount > 0 ? formatCrypto(state.fromAmount, 4, false) : '';
    }
    if (!skipToInput) {
      toAmountInput.value = toAmt > 0 ? formatCrypto(toAmt, 2, true) : '';
    }

    // Auto-scale font size for long numbers
    fromAmountInput.classList.toggle('compact-digits', fromAmountInput.value.length > 8);
    toAmountInput.classList.toggle('compact-digits', toAmountInput.value.length > 8);

    const fromUsd = state.fromAmount * fromTok.price;
    const toUsd = toAmt * toTok.price;
    fromUsdEl.textContent = formatUsd(fromUsd);
    toUsdEl.textContent = formatUsd(toUsd);

    fromBalanceText.textContent = formatBalance(fromTok.balance);
    toBalanceText.textContent = formatBalance(toTok.balance);

    // Rate text
    if (!state.rateInverted) {
      const rStr = rate >= 10 ? rate.toFixed(2).replace('.', ',') : Number(rate.toFixed(5)).toString().replace('.', ',');
      rateText.textContent = `1 ${fromTok.symbol} = ${rStr} ${toTok.symbol}`;
    } else {
      const inv = 1 / rate;
      const rStr = inv >= 10 ? inv.toFixed(2).replace('.', ',') : Number(inv.toFixed(6)).toString().replace('.', ',');
      rateText.textContent = `1 ${toTok.symbol} = ${rStr} ${fromTok.symbol}`;
    }

    slippageValue.textContent = `${state.slippage}%`;
    feeValue.textContent = state.fee;

    // Validation & CTA state
    const insufficient = state.fromAmount > fromTok.balance + 1e-9;
    fromCard.classList.toggle('insufficient', insufficient);
    fromBalanceBtn.classList.toggle('insufficient-text', insufficient);

    if (state.fromAmount <= 0) {
      swapCta.disabled = true;
      swapCtaLabel.textContent = 'Enter an amount';
    } else if (insufficient) {
      swapCta.disabled = true;
      swapCtaLabel.textContent = `Insufficient ${fromTok.symbol} balance`;
    } else {
      swapCta.disabled = false;
      swapCtaLabel.textContent = 'Swap';
    }
  }

  // -------------------------------------------------------------------------
  // Render Buy Panel
  // -------------------------------------------------------------------------
  function renderBuy(skipInput = false) {
    const tok = TOKENS[state.buyToken];
    const method = PAYMENT_METHODS.find((m) => m.id === state.paymentMethod) || PAYMENT_METHODS[0];
    const feeUsd = state.buyUsd * method.feePct;
    const netUsd = Math.max(0, state.buyUsd - feeUsd);
    const outAmt = netUsd / tok.price;

    if (!skipInput) {
      buyAmountInput.value = state.buyUsd > 0 ? String(state.buyUsd) : '';
    }
    const len = Math.max(1, buyAmountInput.value.length);
    buyAmountInput.style.width = `${Math.min(9, len + 0.35)}ch`;

    buyReceivePreview.textContent = `≈ ${formatCrypto(outAmt, 4)} ${tok.symbol}`;
    buyTokenOutput.textContent = formatCrypto(outAmt, 4);
    buyTokenIcon.innerHTML = tok.icon;
    buyTokenSymbol.textContent = tok.symbol;
    buyTokenBalance.textContent = formatBalance(tok.balance);

    paymentMethodValue.textContent = method.label;
    buyFeeValue.textContent = feeUsd === 0 ? '$0.00' : `$${feeUsd.toFixed(2)}`;

    buyPresets.forEach((chip) => {
      chip.classList.toggle('active', Number(chip.dataset.usd) === state.buyUsd);
    });

    if (state.buyUsd <= 0) {
      buyCta.disabled = true;
      buyCtaLabel.textContent = 'Enter an amount';
    } else {
      buyCta.disabled = false;
      buyCtaLabel.textContent = `Buy ${tok.symbol}`;
    }
  }

  // -------------------------------------------------------------------------
  // Render Stake Panel
  // -------------------------------------------------------------------------
  function renderStake(skipInput = false) {
    const tok = TOKENS[state.stakeToken];
    const lock = LOCK_PERIODS.find((l) => l.id === state.lockPeriod) || LOCK_PERIODS[0];
    const totalApy = tok.apy + lock.bonusApy;

    if (!skipInput) {
      stakeAmountInput.value = state.stakeAmount > 0 ? formatCrypto(state.stakeAmount, 4) : '';
    }

    stakeTokenIcon.innerHTML = tok.icon;
    stakeTokenSymbol.textContent = tok.symbol;
    stakeBalanceText.textContent = formatBalance(tok.balance);
    stakeUsdEl.textContent = formatUsd(state.stakeAmount * tok.price);

    stakeApyBadge.textContent = `${totalApy.toFixed(1)}% APY`;
    const yearlyTok = state.stakeAmount * (totalApy / 100);
    const yearlyUsd = yearlyTok * tok.price;
    stakeYearlyReward.textContent = `+${formatCrypto(yearlyTok, 3)} ${tok.symbol} (${formatUsd(yearlyUsd)})`;
    stakeCurrentStaked.textContent = `${formatCrypto(tok.staked, 3)} ${tok.symbol}`;

    lockPeriodValue.textContent = lock.label;
    stakeValidatorValue.textContent = tok.validator;

    const insufficient = state.stakeAmount > tok.balance + 1e-9;
    stakeCard.classList.toggle('insufficient', insufficient);
    stakeBalanceBtn.classList.toggle('insufficient-text', insufficient);

    if (state.stakeAmount <= 0) {
      stakeCta.disabled = true;
      stakeCtaLabel.textContent = 'Enter an amount';
    } else if (insufficient) {
      stakeCta.disabled = true;
      stakeCtaLabel.textContent = `Insufficient ${tok.symbol} balance`;
    } else {
      stakeCta.disabled = false;
      stakeCtaLabel.textContent = `Stake ${tok.symbol}`;
    }
  }

  function renderAll() {
    renderSwap();
    renderBuy();
    renderStake();
  }

  // -------------------------------------------------------------------------
  // Swap Interactions
  // -------------------------------------------------------------------------
  fromAmountInput.addEventListener('input', () => {
    state.fromAmount = parseLocaleNumber(fromAmountInput.value);
    renderSwap(true, false);
  });

  toAmountInput.addEventListener('input', () => {
    const toAmt = parseLocaleNumber(toAmountInput.value);
    const rate = TOKENS[state.fromToken].price / TOKENS[state.toToken].price;
    state.fromAmount = rate > 0 ? toAmt / rate : 0;
    renderSwap(false, true);
  });

  fromBalanceBtn.addEventListener('click', () => {
    const bal = TOKENS[state.fromToken].balance;
    if (bal <= 0) {
      playSound('error');
      showToast(`No ${state.fromToken} balance available`);
      return;
    }
    playSound('tap');
    state.fromAmount = bal;
    renderSwap();
    fromAmountInput.focus();
  });

  flipBtn.addEventListener('click', () => {
    playSound('flip');
    state.isFlipped = !state.isFlipped;
    flipBtn.classList.toggle('flipped', state.isFlipped);

    // Subtle tactile nudge on both cards
    fromCard.classList.remove('swapping-down');
    toCard.classList.remove('swapping-up');
    void fromCard.offsetWidth;
    fromCard.classList.add('swapping-down');
    toCard.classList.add('swapping-up');

    const prevFrom = state.fromToken;
    const prevTo = state.toToken;
    const prevRate = TOKENS[prevFrom].price / TOKENS[prevTo].price;
    const prevToAmt = state.fromAmount * prevRate;

    state.fromToken = prevTo;
    state.toToken = prevFrom;
    state.fromAmount = prevToAmt > 0 ? Number(prevToAmt.toFixed(4)) : 0;
    renderSwap();
  });

  rateBtn.addEventListener('click', () => {
    playSound('tap');
    state.rateInverted = !state.rateInverted;
    renderSwap();
  });

  // -------------------------------------------------------------------------
  // Buy Interactions
  // -------------------------------------------------------------------------
  buyAmountInput.addEventListener('input', () => {
    state.buyUsd = parseLocaleNumber(buyAmountInput.value);
    renderBuy(true);
  });

  buyPresets.forEach((chip) => {
    chip.addEventListener('click', () => {
      playSound('tap');
      state.buyUsd = Number(chip.dataset.usd);
      renderBuy();
    });
  });

  paymentMethodBtn.addEventListener('click', () => {
    openChoiceSheet('Payment Method', PAYMENT_METHODS, state.paymentMethod, (id) => {
      state.paymentMethod = id;
      renderBuy();
    });
  });

  // -------------------------------------------------------------------------
  // Stake Interactions
  // -------------------------------------------------------------------------
  stakeAmountInput.addEventListener('input', () => {
    state.stakeAmount = parseLocaleNumber(stakeAmountInput.value);
    renderStake(true);
  });

  stakeBalanceBtn.addEventListener('click', () => {
    const bal = TOKENS[state.stakeToken].balance;
    if (bal <= 0) {
      playSound('error');
      showToast(`No ${state.stakeToken} balance to stake`);
      return;
    }
    playSound('tap');
    state.stakeAmount = bal;
    renderStake();
  });

  lockPeriodBtn.addEventListener('click', () => {
    const items = LOCK_PERIODS.map((l) => ({
      id: l.id,
      label: l.label,
      sub: l.sub,
      right: l.bonusApy > 0 ? `+${l.bonusApy}% APY` : 'Base APY'
    }));
    openChoiceSheet('Lock Period', items, state.lockPeriod, (id) => {
      state.lockPeriod = id;
      renderStake();
    });
  });

  // -------------------------------------------------------------------------
  // Liquid Sheet Controller
  // -------------------------------------------------------------------------
  function openSheet(sheetEl) {
    if (state.activeSheet && state.activeSheet !== sheetEl) {
      state.activeSheet.classList.remove('on');
      state.activeSheet.setAttribute('aria-hidden', 'true');
    }
    state.activeSheet = sheetEl;
    sheetBackdrop.classList.add('on');
    sheetEl.classList.add('on');
    sheetEl.setAttribute('aria-hidden', 'false');
    playSound('sheet');
  }

  function closeSheet() {
    if (!state.activeSheet) return;
    state.activeSheet.classList.remove('on');
    state.activeSheet.setAttribute('aria-hidden', 'true');
    sheetBackdrop.classList.remove('on');
    state.activeSheet = null;
  }

  document.querySelectorAll('.sheet').forEach((s) => s.setAttribute('aria-hidden', 'true'));

  sheetBackdrop.addEventListener('click', closeSheet);
  document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSound('tap');
      closeSheet();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeSheet) {
      closeSheet();
    }
  });

  // -------------------------------------------------------------------------
  // Token Selector Sheet
  // -------------------------------------------------------------------------
  function openTokenPicker(target) {
    state.tokenPickerTarget = target;
    tokenSearchInput.value = '';
    renderTokenPicker('');
    openSheet(tokenSheet);
    setTimeout(() => tokenSearchInput.focus(), 180);
  }

  function renderTokenPicker(query) {
    const q = query.trim().toLowerCase();
    const isStake = state.tokenPickerTarget === 'stake';
    const currentSym =
      state.tokenPickerTarget === 'from' ? state.fromToken :
      state.tokenPickerTarget === 'to' ? state.toToken :
      state.tokenPickerTarget === 'buy' ? state.buyToken :
      state.stakeToken;

    const allTokens = Object.values(TOKENS).filter((t) => !isStake || t.stakeable);

    // Popular chips
    const popularSyms = isStake ? ['ETH', 'AIOZ', 'SOL', 'USDC'] : ['ETH', 'AIOZ', 'USDC', 'SOL', 'WBTC'];
    popularTokenChips.innerHTML = popularSyms
      .map((sym) => {
        const t = TOKENS[sym];
        const active = sym === currentSym ? 'active' : '';
        return `
          <button class="pop-chip ${active}" data-pick-token="${sym}" type="button">
            <span class="mini-icon">${t.icon}</span>
            <span>${t.symbol}</span>
          </button>
        `;
      })
      .join('');

    // Filtered list
    const filtered = allTokens.filter(
      (t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      tokenList.innerHTML = `<div class="activity-empty">No tokens match "${query}"</div>`;
    } else {
      tokenList.innerHTML = filtered
        .map((t) => {
          const sel = t.symbol === currentSym ? 'selected' : '';
          const balStr = t.balance > 0 ? formatCrypto(t.balance, 4) : '0';
          const chgClass = t.change24h >= 0 ? 'up' : 'down';
          const chgSign = t.change24h >= 0 ? '+' : '';
          return `
            <button class="token-row ${sel}" data-pick-token="${t.symbol}" type="button">
              <div class="token-row-left">
                <span class="token-icon">${t.icon}</span>
                <div class="token-row-meta">
                  <span class="token-row-sym">${t.symbol}</span>
                  <span class="token-row-name">${t.name}</span>
                </div>
              </div>
              <div class="token-row-right">
                <span class="token-row-bal">${balStr}</span>
                <span class="token-row-change ${chgClass}">${chgSign}${t.change24h.toFixed(2)}%</span>
              </div>
            </button>
          `;
        })
        .join('');
    }

    tokenSheet.querySelectorAll('[data-pick-token]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectToken(btn.dataset.pickToken);
      });
    });
  }

  function selectToken(sym) {
    playSound('tap');
    if (state.tokenPickerTarget === 'from') {
      if (sym === state.toToken) {
        state.toToken = state.fromToken;
      }
      state.fromToken = sym;
      renderSwap();
    } else if (state.tokenPickerTarget === 'to') {
      if (sym === state.fromToken) {
        state.fromToken = state.toToken;
      }
      state.toToken = sym;
      renderSwap();
    } else if (state.tokenPickerTarget === 'buy') {
      state.buyToken = sym;
      renderBuy();
    } else if (state.tokenPickerTarget === 'stake') {
      state.stakeToken = sym;
      state.stakeAmount = Math.min(state.stakeAmount, TOKENS[sym].balance) || Math.min(1, TOKENS[sym].balance);
      renderStake();
    }
    closeSheet();
  }

  tokenSearchInput.addEventListener('input', () => renderTokenPicker(tokenSearchInput.value));
  fromTokenBtn.addEventListener('click', () => openTokenPicker('from'));
  toTokenBtn.addEventListener('click', () => openTokenPicker('to'));
  buyTokenBtn.addEventListener('click', () => openTokenPicker('buy'));
  stakeTokenBtn.addEventListener('click', () => openTokenPicker('stake'));

  // -------------------------------------------------------------------------
  // Slippage & Fee Sheets
  // -------------------------------------------------------------------------
  function updateSlippageUI() {
    slippageOptions.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.slippage) === state.slippage);
    });
    if (state.slippage < 0.2) {
      slippageNote.textContent = 'Very tight slippage — your transaction may fail during volatility.';
      slippageNote.classList.add('warn');
    } else if (state.slippage > 3) {
      slippageNote.textContent = 'High slippage — your swap may be frontrun for a worse price.';
      slippageNote.classList.add('warn');
    } else {
      slippageNote.textContent = 'Standard tolerance — balanced protection against price swings.';
      slippageNote.classList.remove('warn');
    }
    renderSwap();
  }

  slippageBtn.addEventListener('click', () => {
    customSlippageInput.value = String(state.slippage);
    updateSlippageUI();
    openSheet(slippageSheet);
  });

  slippageOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSound('tap');
      state.slippage = Number(btn.dataset.slippage);
      customSlippageInput.value = String(state.slippage);
      updateSlippageUI();
      setTimeout(closeSheet, 180);
    });
  });

  customSlippageInput.addEventListener('input', () => {
    const val = parseLocaleNumber(customSlippageInput.value);
    if (val > 0 && val <= 50) {
      state.slippage = val;
      updateSlippageUI();
    }
  });

  feeBtn.addEventListener('click', () => {
    feeOptions.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fee === state.fee);
    });
    openSheet(feeSheet);
  });

  feeOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSound('tap');
      state.fee = btn.dataset.fee;
      feeOptions.forEach((b) => b.classList.toggle('active', b === btn));
      renderSwap();
      setTimeout(closeSheet, 180);
    });
  });

  // Generic Choice Sheet (Payment Method / Lock Period)
  function openChoiceSheet(title, items, activeId, onPick) {
    choiceSheetTitle.textContent = title;
    choiceList.innerHTML = items
      .map((item) => {
        const active = item.id === activeId ? 'active' : '';
        const rightText = item.right || (item.feePct === 0 ? 'Free' : item.feePct ? `${(item.feePct * 100).toFixed(1)}%` : '');
        return `
          <button class="fee-option ${active}" data-choice-id="${item.id}" type="button">
            <div class="fee-opt-left">
              <span class="fee-opt-name">${item.label}</span>
              <span class="fee-opt-eta">${item.sub}</span>
            </div>
            <span class="fee-opt-price">${rightText}</span>
          </button>
        `;
      })
      .join('');

    choiceList.querySelectorAll('[data-choice-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('tap');
        onPick(btn.dataset.choiceId);
        closeSheet();
      });
    });

    openSheet(choiceSheet);
  }

  // -------------------------------------------------------------------------
  // Transaction Review & Animated Execution
  // -------------------------------------------------------------------------
  function openSwapConfirm() {
    const fromTok = TOKENS[state.fromToken];
    const toTok = TOKENS[state.toToken];
    const rate = fromTok.price / toTok.price;
    const toAmt = state.fromAmount * rate;
    const minReceived = toAmt * (1 - state.slippage / 100);
    const feeObj = FEE_TIERS[state.fee];

    confirmTitle.textContent = 'Review Swap';
    confirmBody.innerHTML = `
      <div class="confirm-summary">
        <div class="confirm-leg">
          <div class="confirm-leg-left">
            <span class="token-icon">${fromTok.icon}</span>
            <div>
              <div class="confirm-leg-amount">${formatCrypto(state.fromAmount, 4)} ${fromTok.symbol}</div>
              <div class="confirm-leg-sub">${formatUsd(state.fromAmount * fromTok.price)}</div>
            </div>
          </div>
        </div>
        <div class="confirm-arrow">↓</div>
        <div class="confirm-leg">
          <div class="confirm-leg-left">
            <span class="token-icon">${toTok.icon}</span>
            <div>
              <div class="confirm-leg-amount">${formatCrypto(toAmt, 2)} ${toTok.symbol}</div>
              <div class="confirm-leg-sub">${formatUsd(toAmt * toTok.price)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="confirm-meta">
        <div class="confirm-meta-row"><span>Max Slippage</span><span>${state.slippage}%</span></div>
        <div class="confirm-meta-row"><span>Minimum Received</span><span>${formatCrypto(minReceived, 2)} ${toTok.symbol}</span></div>
        <div class="confirm-meta-row"><span>Network Fee (${feeObj.label})</span><span>$${feeObj.usd.toFixed(2)} · ${feeObj.eta}</span></div>
      </div>

      <button class="cta-btn" id="confirmExecuteBtn" type="button">
        <span class="cta-dots-left" aria-hidden="true"></span>
        <span class="cta-dots-right" aria-hidden="true"></span>
        <span class="cta-glow" aria-hidden="true"></span>
        <span class="cta-label">Confirm Swap</span>
      </button>
    `;

    attachCtaGlow($('confirmExecuteBtn'));
    $('confirmExecuteBtn').addEventListener('click', () => {
      executeTransaction({
        type: 'Swap',
        title: `Swapped ${formatCrypto(state.fromAmount, 3)} ${fromTok.symbol} → ${formatCrypto(toAmt, 2)} ${toTok.symbol}`,
        summary: `You received ${formatCrypto(toAmt, 2)} ${toTok.symbol} in your wallet.`,
        steps: ['Routing best on-chain liquidity', 'Signing swap transaction', 'Confirming block finality'],
        onComplete: () => {
          fromTok.balance = Math.max(0, fromTok.balance - state.fromAmount);
          toTok.balance += toAmt;
          state.fromAmount = Math.min(state.fromAmount, fromTok.balance);
          renderAll();
        }
      });
    });

    openSheet(confirmSheet);
  }

  function openBuyConfirm() {
    const tok = TOKENS[state.buyToken];
    const method = PAYMENT_METHODS.find((m) => m.id === state.paymentMethod) || PAYMENT_METHODS[0];
    const feeUsd = state.buyUsd * method.feePct;
    const netUsd = Math.max(0, state.buyUsd - feeUsd);
    const outAmt = netUsd / tok.price;

    confirmTitle.textContent = 'Review Purchase';
    confirmBody.innerHTML = `
      <div class="confirm-summary">
        <div class="confirm-leg">
          <div class="confirm-leg-left">
            <span class="token-icon">${tok.icon}</span>
            <div>
              <div class="confirm-leg-amount">${formatCrypto(outAmt, 4)} ${tok.symbol}</div>
              <div class="confirm-leg-sub">Paying ${formatUsd(state.buyUsd)} via ${method.label}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="confirm-meta">
        <div class="confirm-meta-row"><span>Payment Method</span><span>${method.label}</span></div>
        <div class="confirm-meta-row"><span>Processing Fee</span><span>${feeUsd === 0 ? 'Free' : '$' + feeUsd.toFixed(2)}</span></div>
        <div class="confirm-meta-row"><span>Total Charged</span><span>$${state.buyUsd.toFixed(2)}</span></div>
      </div>

      <button class="cta-btn" id="confirmExecuteBtn" type="button">
        <span class="cta-dots-left" aria-hidden="true"></span>
        <span class="cta-dots-right" aria-hidden="true"></span>
        <span class="cta-glow" aria-hidden="true"></span>
        <span class="cta-label">Pay $${state.buyUsd.toLocaleString('en-US')}</span>
      </button>
    `;

    attachCtaGlow($('confirmExecuteBtn'));
    $('confirmExecuteBtn').addEventListener('click', () => {
      executeTransaction({
        type: 'Buy',
        title: `Bought ${formatCrypto(outAmt, 4)} ${tok.symbol} for $${state.buyUsd}`,
        summary: `${formatCrypto(outAmt, 4)} ${tok.symbol} has been added to your balance.`,
        steps: [`Authorizing ${method.label}`, 'Settling instant liquidity', 'Crediting wallet balance'],
        onComplete: () => {
          tok.balance += outAmt;
          renderAll();
        }
      });
    });

    openSheet(confirmSheet);
  }

  function openStakeConfirm() {
    const tok = TOKENS[state.stakeToken];
    const lock = LOCK_PERIODS.find((l) => l.id === state.lockPeriod) || LOCK_PERIODS[0];
    const totalApy = tok.apy + lock.bonusApy;

    confirmTitle.textContent = 'Review Stake';
    confirmBody.innerHTML = `
      <div class="confirm-summary">
        <div class="confirm-leg">
          <div class="confirm-leg-left">
            <span class="token-icon">${tok.icon}</span>
            <div>
              <div class="confirm-leg-amount">${formatCrypto(state.stakeAmount, 4)} ${tok.symbol}</div>
              <div class="confirm-leg-sub">Earning ${totalApy.toFixed(1)}% APY · ${lock.label}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="confirm-meta">
        <div class="confirm-meta-row"><span>Validator</span><span>${tok.validator}</span></div>
        <div class="confirm-meta-row"><span>Lock Period</span><span>${lock.label}</span></div>
        <div class="confirm-meta-row"><span>Estimated APY</span><span>${totalApy.toFixed(1)}%</span></div>
      </div>

      <button class="cta-btn" id="confirmExecuteBtn" type="button">
        <span class="cta-dots-left" aria-hidden="true"></span>
        <span class="cta-dots-right" aria-hidden="true"></span>
        <span class="cta-glow" aria-hidden="true"></span>
        <span class="cta-label">Confirm Stake</span>
      </button>
    `;

    attachCtaGlow($('confirmExecuteBtn'));
    $('confirmExecuteBtn').addEventListener('click', () => {
      executeTransaction({
        type: 'Stake',
        title: `Staked ${formatCrypto(state.stakeAmount, 4)} ${tok.symbol} (${totalApy.toFixed(1)}% APY)`,
        summary: `Your ${formatCrypto(state.stakeAmount, 4)} ${tok.symbol} is now actively earning rewards.`,
        steps: ['Delegating to validator', 'Signing staking contract', 'Activating reward stream'],
        onComplete: () => {
          tok.balance = Math.max(0, tok.balance - state.stakeAmount);
          tok.staked += state.stakeAmount;
          state.stakeAmount = Math.min(state.stakeAmount, tok.balance);
          renderAll();
        }
      });
    });

    openSheet(confirmSheet);
  }

  function executeTransaction({ type, title, summary, steps, onComplete }) {
    playSound('tap');
    confirmTitle.textContent = `${type} in progress`;

    confirmBody.innerHTML = `
      <div class="tx-status-view">
        <div class="tx-spinner"></div>
        <div class="tx-status-title">Processing ${type}...</div>
        <div class="tx-steps">
          ${steps.map((s, idx) => `
            <div class="tx-step ${idx === 0 ? 'active' : ''}" id="txStep-${idx}">
              <span class="tx-step-dot"></span>
              <span>${s}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const advance = (idx) => {
      const prev = $(`txStep-${idx - 1}`);
      if (prev) {
        prev.classList.remove('active');
        prev.classList.add('done');
      }
      const cur = $(`txStep-${idx}`);
      if (cur) {
        cur.classList.add('active');
      }
    };

    setTimeout(() => {
      playSound('tap');
      advance(1);
    }, 650);

    setTimeout(() => {
      playSound('tap');
      advance(2);
    }, 1350);

    setTimeout(() => {
      onComplete();
      state.activities.unshift({
        type,
        title,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
  
      playSound('success');
      launchConfetti();

      confirmTitle.textContent = 'Completed';
      confirmBody.innerHTML = `
        <div class="tx-status-view">
          <div class="tx-check-circle">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="tx-status-title">${type} Successful!</div>
          <div class="tx-status-sub">${summary}</div>
          <button class="cta-btn" id="txDoneBtn" type="button" style="margin-top: 6px;">
            <span class="cta-dots-left" aria-hidden="true"></span>
            <span class="cta-dots-right" aria-hidden="true"></span>
            <span class="cta-glow" aria-hidden="true"></span>
            <span class="cta-label">Done</span>
          </button>
        </div>
      `;
      attachCtaGlow($('txDoneBtn'));
      $('txDoneBtn').addEventListener('click', () => {
        playSound('tap');
        closeSheet();
        showToast(title);
      });
    }, 2050);
  }

  swapCta.addEventListener('click', () => {
    if (swapCta.disabled) {
      playSound('error');
      widgetShell.classList.remove('shake');
      void widgetShell.offsetWidth;
      widgetShell.classList.add('shake');
      return;
    }
    openSwapConfirm();
  });

  buyCta.addEventListener('click', () => {
    if (buyCta.disabled) return;
    openBuyConfirm();
  });

  stakeCta.addEventListener('click', () => {
    if (stakeCta.disabled) return;
    openStakeConfirm();
  });

  // -------------------------------------------------------------------------
  // Cursor-Reactive Luminous Glow on CTA Buttons
  // -------------------------------------------------------------------------
  function attachCtaGlow(btn) {
    if (!btn) return;
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', `${x}%`);
      btn.style.setProperty('--my', `${y}%`);
    });
  }

  document.querySelectorAll('.cta-btn').forEach(attachCtaGlow);

  // -------------------------------------------------------------------------
  // Confetti Celebration Burst (Confined to Widget)
  // -------------------------------------------------------------------------
  function launchConfetti() {
    const rect = widgetShell.getBoundingClientRect();
    confettiCanvas.width = rect.width * window.devicePixelRatio;
    confettiCanvas.height = rect.height * window.devicePixelRatio;
    const ctx = confettiCanvas.getContext('2d');
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const colors = ['#2074ff', '#60a5fa', '#bfdbfe', '#12b76a', '#6366f1', '#38bdf8'];
    const particles = Array.from({ length: 46 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const speed = 4 + Math.random() * 6.5;
      return {
        x: rect.width / 2,
        y: rect.height * 0.58,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        isCircle: Math.random() > 0.45
      };
    });

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.985;
        p.rot += p.vrot;
        if (frame > 28) p.alpha -= 0.025;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.isCircle) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          }
          ctx.restore();
        }
      });
      frame++;
      if (alive && frame < 95) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // -------------------------------------------------------------------------
  // Initial Render
  // -------------------------------------------------------------------------
  renderAll();
})();
