/**
 * HGM Empreendimentos — Script Principal
 * Lê window.DADOS_HGM (dados-loja.js) e renderiza toda a interface de forma
 * compatível tanto com abertura local (file://) quanto em qualquer servidor web.
 */

(function () {
  "use strict";

  var ICONES_CATEGORIA = {
    lubrificantes:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5z"></path>' +
      '<path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"></path>' +
      "</svg>",
    filtros:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"></ellipse>' +
      '<path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13"></path>' +
      '<path d="M5 10c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"></path>' +
      '<line x1="9" y1="8.5" x2="9" y2="20"></line>' +
      '<line x1="15" y1="8.5" x2="15" y2="20"></line>' +
      "</svg>",
    aditivos:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14 14.76V3.5a2 2 0 0 0-4 0v11.26a4.5 4.5 0 1 0 4 0z"></path>' +
      '<circle cx="12" cy="17.5" r="1.5" fill="currentColor"></circle>' +
      "</svg>",
    quimicos:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="7" y="8" width="10" height="13" rx="2"></rect>' +
      '<path d="M9 8V5h6v3"></path>' +
      '<path d="M12 5V3"></path>' +
      '<path d="M15 3h4"></path>' +
      '<line x1="10" y1="13" x2="14" y2="13"></line>' +
      "</svg>",
    revisao:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>' +
      "</svg>"
  };

  var ICONES_DIFERENCIAIS = {
    original:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
      '<polyline points="9 12 11 14 15 10"></polyline>' +
      "</svg>",
    nota:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
      '<polyline points="14 2 14 8 20 8"></polyline>' +
      '<line x1="8" y1="13" x2="16" y2="13"></line>' +
      '<line x1="8" y1="17" x2="14" y2="17"></line>' +
      "</svg>",
    envio:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="1" y="3" width="15" height="13"></rect>' +
      '<polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>' +
      '<circle cx="5.5" cy="18.5" r="2.5"></circle>' +
      '<circle cx="18.5" cy="18.5" r="2.5"></circle>' +
      "</svg>",
    compra:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>' +
      '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' +
      "</svg>"
  };

  function escapeHtml(texto) {
    return String(texto || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizarInstagram(valor) {
    var limpo = String(valor || "").trim();
    if (!limpo) return null;
    if (/^https?:\/\//i.test(limpo)) {
      return { url: limpo, rotulo: limpo.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "@").replace(/\/$/, "") };
    }
    var handle = limpo.replace(/^@/, "");
    return {
      url: "https://instagram.com/" + handle,
      rotulo: "@" + handle
    };
  }

  function preencherDadosGerais(dados) {
    var empresa = dados.empresa || {};
    var links = dados.links || {};

    var mapaTexto = {
      nome: empresa.nome || "HGM Empreendimentos",
      slogan: empresa.slogan || "",
      descricaoCurta: empresa.descricaoCurta || "",
      cidadeUf: empresa.cidadeUf || "",
      cnpj: empresa.cnpj || "",
      horarioAtendimento: empresa.horarioAtendimento || ""
    };

    Object.keys(mapaTexto).forEach(function (chave) {
      var elementos = document.querySelectorAll('[data-bind="' + chave + '"]');
      elementos.forEach(function (el) {
        if (mapaTexto[chave]) {
          el.textContent = mapaTexto[chave];
        }
      });
    });

    // Links Mercado Livre
    var urlLoja = links.mercadoLivreLoja || "#";
    document.querySelectorAll('[data-bind-ml="loja"]').forEach(function (el) {
      el.setAttribute("href", urlLoja);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // Campos opcionais: oculta automaticamente quando estiverem vazios ("")
    ["cnpj", "email", "instagram", "horarioAtendimento"].forEach(function (campo) {
      var valor = String(empresa[campo] || "").trim();
      var blocos = document.querySelectorAll('[data-optional-field="' + campo + '"]');

      blocos.forEach(function (bloco) {
        if (!valor) {
          bloco.setAttribute("hidden", "");
          return;
        }
        bloco.removeAttribute("hidden");

        if (campo === "email") {
          var linkEmail = bloco.querySelector('[data-bind-email="email"]');
          if (linkEmail) {
            linkEmail.setAttribute("href", "mailto:" + valor);
            linkEmail.textContent = valor;
          }
        } else if (campo === "instagram") {
          var ig = normalizarInstagram(valor);
          var linkIg = bloco.querySelector('[data-bind-instagram="instagram"]');
          if (linkIg && ig) {
            linkIg.setAttribute("href", ig.url);
            linkIg.textContent = ig.rotulo;
          }
        }
      });
    });

    var anoEl = document.getElementById("anoAtual");
    if (anoEl) {
      anoEl.textContent = String(new Date().getFullYear());
    }
  }

  function renderizarMarcas(marcas) {
    var container = document.getElementById("marcasContainer");
    if (!container || !Array.isArray(marcas)) return;

    var grupoHtml = marcas
      .map(function (marca) {
        return '<span class="brand-pill">' + escapeHtml(marca) + "</span>";
      })
      .join("");

    container.innerHTML =
      '<div class="brands-marquee__group">' +
      grupoHtml +
      "</div>" +
      '<div class="brands-marquee__group" aria-hidden="true">' +
      grupoHtml +
      "</div>";
  }

  function renderizarCategorias(categorias, urlPadraoMl) {
    var container = document.getElementById("categoriasContainer");
    if (!container || !Array.isArray(categorias)) return;

    container.innerHTML = categorias
      .map(function (cat, idx) {
        var iconeSvg = ICONES_CATEGORIA[cat.icone] || ICONES_CATEGORIA.lubrificantes;
        var linkDestino = cat.linkMercadoLivre || urlPadraoMl;
        var tagsHtml = (cat.itens || [])
          .map(function (item) {
            return '<span class="category-tag">' + escapeHtml(item) + "</span>";
          })
          .join("");

        return (
          '<article class="category-card" data-reveal="up" style="--reveal-delay: ' +
          idx * 85 +
          'ms">' +
          '  <div class="category-card__top">' +
          '    <div class="category-card__icon">' + iconeSvg + "</div>" +
          '    <span class="category-card__segment">' + escapeHtml(cat.segmento) + "</span>" +
          "  </div>" +
          '  <h3 class="category-card__title">' + escapeHtml(cat.nome) + "</h3>" +
          '  <p class="category-card__desc">' + escapeHtml(cat.descricao) + "</p>" +
          '  <div class="category-card__tags">' + tagsHtml + "</div>" +
          '  <a href="' + escapeHtml(linkDestino) + '" class="category-card__cta" target="_blank" rel="noopener noreferrer">' +
          "    <span>Ver linha no Mercado Livre</span>" +
          '    <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
          '      <line x1="5" y1="12" x2="19" y2="12"></line>' +
          '      <polyline points="12 5 19 12 12 19"></polyline>' +
          "    </svg>" +
          "  </a>" +
          "</article>"
        );
      })
      .join("");
  }

  var revealObserver = null;

  function observarElementosReveal(escopo) {
    var raiz = escopo || document;
    var itens = Array.prototype.slice.call(raiz.querySelectorAll("[data-reveal]"));
    if (!itens.length) return;

    if (
      !document.documentElement.classList.contains("has-scroll-anim") ||
      !("IntersectionObserver" in window)
    ) {
      itens.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
      );
    }

    itens.forEach(function (el) {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function renderizarProdutos(produtos, categoriaSelecionada, urlPadraoMl) {
    var container = document.getElementById("produtosContainer");
    if (!container) return;

    var lista = (produtos || []).filter(function (prod) {
      return categoriaSelecionada === "todos" || prod.categoriaId === categoriaSelecionada;
    });

    container.innerHTML = lista
      .map(function (prod, idx) {
        var linkProduto = prod.linkMercadoLivre || urlPadraoMl;
        return (
          '<article class="product-card" data-categoria="' +
          escapeHtml(prod.categoriaId) +
          '" data-reveal="up" style="--reveal-delay: ' +
          (idx % 3) * 85 +
          'ms">' +
          '  <div class="product-card__media">' +
          '    <img src="' + escapeHtml(prod.imagem) + '" alt="' + escapeHtml(prod.nome) + '" class="product-card__img" loading="lazy" />' +
          '    <div class="product-card__badges">' +
          '      <span class="product-badge product-badge--app">' + escapeHtml(prod.aplicacao) + "</span>" +
          (prod.destaqueTag
            ? '<span class="product-badge product-badge--tag">' + escapeHtml(prod.destaqueTag) + "</span>"
            : "") +
          "    </div>" +
          "  </div>" +
          '  <div class="product-card__body">' +
          '    <span class="product-card__cat">' + escapeHtml(prod.categoriaNome) + "</span>" +
          '    <h3 class="product-card__title">' + escapeHtml(prod.nome) + "</h3>" +
          '    <p class="product-card__desc">' + escapeHtml(prod.descricaoCurta) + "</p>" +
          '    <div class="product-card__actions">' +
          '      <a href="' + escapeHtml(linkProduto) + '" class="btn product-card__btn" target="_blank" rel="noopener noreferrer">' +
          "        <span>Ver no Mercado Livre</span>" +
          '        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
          '          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
          '          <polyline points="15 3 21 3 21 9"></polyline>' +
          '          <line x1="10" y1="14" x2="21" y2="3"></line>' +
          "        </svg>" +
          "      </a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    observarElementosReveal(container);

    // Fallback elegante caso alguma imagem editada futuramente não seja encontrada
    container.querySelectorAll(".product-card__img").forEach(function (img) {
      img.addEventListener("error", function () {
        var media = img.parentElement;
        if (!media) return;
        img.remove();
        var fallback = document.createElement("div");
        fallback.className = "product-fallback";
        fallback.innerHTML =
          '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
          '<rect x="3" y="3" width="18" height="18" rx="3"></rect>' +
          '<circle cx="8.5" cy="8.5" r="1.5"></circle>' +
          '<polyline points="21 15 16 10 5 21"></polyline>' +
          "</svg>" +
          "<span>HGM Empreendimentos</span>";
        media.insertBefore(fallback, media.firstChild);
      });
    });
  }

  function configurarVitrine(dados) {
    var filtrosEl = document.getElementById("vitrineFiltros");
    var produtos = dados.produtosDestaque || [];
    var categorias = dados.categorias || [];
    var urlPadraoMl = (dados.links && dados.links.mercadoLivreLoja) || "#";

    if (!filtrosEl) return;

    var botoes = [{ id: "todos", nome: "Todos" }].concat(
      categorias.map(function (c) {
        var rotuloCurto = c.nome;
        if (c.id === "aditivos") rotuloCurto = "Aditivos de Radiador";
        if (c.id === "quimicos") rotuloCurto = "Graxas e Químicos";
        if (c.id === "revisao") rotuloCurto = "Revisão Rápida";
        return { id: c.id, nome: rotuloCurto };
      })
    );

    filtrosEl.innerHTML = botoes
      .map(function (b, idx) {
        var ativo = idx === 0;
        return (
          '<button type="button" class="filter-tab' +
          (ativo ? " is-active" : "") +
          '" role="tab" aria-selected="' +
          (ativo ? "true" : "false") +
          '" data-filter="' +
          escapeHtml(b.id) +
          '">' +
          escapeHtml(b.nome) +
          "</button>"
        );
      })
      .join("");

    renderizarProdutos(produtos, "todos", urlPadraoMl);

    filtrosEl.addEventListener("click", function (evento) {
      var botao = evento.target.closest(".filter-tab");
      if (!botao) return;

      filtrosEl.querySelectorAll(".filter-tab").forEach(function (item) {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      botao.classList.add("is-active");
      botao.setAttribute("aria-selected", "true");
      renderizarProdutos(produtos, botao.getAttribute("data-filter") || "todos", urlPadraoMl);
    });
  }

  function renderizarDiferenciais(diferenciais) {
    var container = document.getElementById("diferenciaisContainer");
    if (!container || !Array.isArray(diferenciais)) return;

    container.innerHTML = diferenciais
      .map(function (item, idx) {
        var icone = ICONES_DIFERENCIAIS[item.icone] || ICONES_DIFERENCIAIS.original;
        return (
          '<article class="diff-card" data-reveal="up" style="--reveal-delay: ' +
          idx * 85 +
          'ms">' +
          '  <div class="diff-card__icon">' + icone + "</div>" +
          '  <h3 class="diff-card__title">' + escapeHtml(item.titulo) + "</h3>" +
          '  <p class="diff-card__desc">' + escapeHtml(item.descricao) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function configurarNavegacao() {
    var header = document.querySelector(".site-header");
    var toggle = document.getElementById("menuToggle");
    var drawer = document.getElementById("mobileDrawer");

    window.addEventListener(
      "scroll",
      function () {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var aberto = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!aberto));
        if (aberto) {
          drawer.setAttribute("hidden", "");
        } else {
          drawer.removeAttribute("hidden");
        }
      });

      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          toggle.setAttribute("aria-expanded", "false");
          drawer.setAttribute("hidden", "");
        });
      });

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          toggle.setAttribute("aria-expanded", "false");
          drawer.setAttribute("hidden", "");
          toggle.focus();
        }
      });
    }

    // Destaque automático do link ativo durante a rolagem
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav__link"));
    var secoes = navLinks
      .map(function (link) {
        var id = link.getAttribute("href");
        return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && secoes.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var idAtivo = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === idAtivo);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      secoes.forEach(function (secao) {
        observer.observe(secao);
      });
    }
  }

  function configurarScrollModerno(reducedMotion) {
    var progressBar = document.getElementById("scrollProgress");
    var topBtn = document.getElementById("scrollTopBtn");
    var topRing = document.getElementById("scrollTopRing");
    var heroEl = document.getElementById("inicio");
    var parallaxBg = document.querySelector('[data-parallax="bg"]');
    var parallaxCard = document.querySelector('[data-parallax="card"]');
    var parallaxContent = document.querySelector('[data-parallax="content"]');
    var mlBanner = document.querySelector(".ml-banner");
    var circunferencia = 132;

    var visualRaf = 0;

    function atualizarVisuaisScroll() {
      visualRaf = 0;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
      }

      if (topBtn) {
        topBtn.classList.toggle("is-visible", scrollY > 360);
      }

      if (topRing) {
        topRing.style.strokeDashoffset = (circunferencia * (1 - progress)).toFixed(2);
      }

      if (reducedMotion) return;

      var heroHeight = heroEl ? heroEl.offsetHeight : 700;
      var desktop = window.innerWidth >= 992;

      if (scrollY < heroHeight + 120) {
        if (parallaxBg) {
          parallaxBg.style.transform =
            "translate3d(0, " + (scrollY * 0.24).toFixed(1) + "px, 0) scale(1.06)";
        }
        if (parallaxCard) {
          parallaxCard.style.transform = desktop
            ? "translate3d(0, " + (-scrollY * 0.08).toFixed(1) + "px, 0)"
            : "";
        }
        if (parallaxContent) {
          parallaxContent.style.transform = desktop
            ? "translate3d(0, " + (scrollY * 0.06).toFixed(1) + "px, 0)"
            : "";
        }
      }

      if (mlBanner && mlBanner.classList.contains("is-visible")) {
        var rect = mlBanner.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        if (rect.top < vh && rect.bottom > 0) {
          var centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
          var shiftY = Math.max(-12, Math.min(12, centerOffset * 20));
          mlBanner.style.transform = "translate3d(0, " + shiftY.toFixed(1) + "px, 0)";
        }
      }
    }

    function agendarAtualizacaoVisual() {
      if (!visualRaf) {
        visualRaf = window.requestAnimationFrame(atualizarVisuaisScroll);
      }
    }

    window.addEventListener("scroll", agendarAtualizacaoVisual, { passive: true });
    window.addEventListener("resize", agendarAtualizacaoVisual, { passive: true });
    atualizarVisuaisScroll();

    // Botão voltar ao topo
    if (topBtn) {
      topBtn.addEventListener("click", function () {
        cancelarInercia();
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? "auto" : "smooth"
        });
      });
    }

    // Inércia suave de rolagem no desktop (ponteiro fino) sem travar trackpad/zoom/teclado
    var targetY = window.scrollY || 0;
    var currentY = targetY;
    var inertiaRaf = 0;

    function cancelarInercia() {
      if (inertiaRaf) {
        window.cancelAnimationFrame(inertiaRaf);
        inertiaRaf = 0;
      }
      targetY = window.scrollY || 0;
      currentY = targetY;
    }

    function animarInercia() {
      var diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        currentY = targetY;
        inertiaRaf = 0;
        return;
      }
      currentY += diff * 0.11;
      window.scrollTo({ top: currentY, behavior: "instant" });
      inertiaRaf = window.requestAnimationFrame(animarInercia);
    }

    var ponteiroFino =
      !reducedMotion &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;

    if (ponteiroFino) {
      window.addEventListener(
        "wheel",
        function (ev) {
          if (ev.ctrlKey || ev.metaKey || ev.defaultPrevented) return;
          var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          if (maxScroll <= 0) return;

          ev.preventDefault();
          if (!inertiaRaf) {
            currentY = window.scrollY || 0;
            targetY = currentY;
          }
          var delta = ev.deltaMode === 1 ? ev.deltaY * 32 : ev.deltaY;
          targetY = Math.max(0, Math.min(maxScroll, targetY + delta * 1.05));
          if (!inertiaRaf) {
            inertiaRaf = window.requestAnimationFrame(animarInercia);
          }
        },
        { passive: false }
      );

      ["mousedown", "touchstart", "keydown"].forEach(function (evtName) {
        window.addEventListener(evtName, cancelarInercia, { passive: true });
      });

      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", cancelarInercia);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      document.documentElement.classList.add("has-scroll-anim");
    }

    var dados = window.DADOS_HGM || {};
    var urlLoja = (dados.links && dados.links.mercadoLivreLoja) || "#";

    preencherDadosGerais(dados);
    renderizarMarcas(dados.marcas || []);
    renderizarCategorias(dados.categorias || [], urlLoja);
    configurarVitrine(dados);
    renderizarDiferenciais(dados.diferenciais || []);
    configurarNavegacao();
    observarElementosReveal(document);
    configurarScrollModerno(reducedMotion);
  });
})();
