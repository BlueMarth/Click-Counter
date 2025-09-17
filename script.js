// Counter app with separated concerns and no globals

function createCounterModel(initialValue = 0) {
  let value = Math.max(0, Number(initialValue) || 0);

  function getValue() {
    return value;
  }

  function increment() {
    if (value < 0) value = 0;
    value += 1;
    return value;
  }

  function reset() {
    value = 0;
    return value;
  }

  return { getValue, increment, reset };
}

function selectDomElements(rootDocument) {
  return {
    countEl: rootDocument.getElementById('count'),
    incrementBtn: rootDocument.getElementById('incrementBtn'),
    resetBtn: rootDocument.getElementById('resetBtn')
  };
}

function render(model, elements) {
  if (elements.countEl) {
    elements.countEl.textContent = String(model.getValue());
  }
  if (elements.resetBtn) {
    elements.resetBtn.disabled = model.getValue() === 0;
  }
}

function bindEvents(model, elements, onRender) {
  if (elements.incrementBtn) {
    elements.incrementBtn.addEventListener('click', function () {
      model.increment();
      onRender();
    });
  }
  if (elements.resetBtn) {
    elements.resetBtn.addEventListener('click', function () {
      model.reset();
      onRender();
    });
  }
}

function init(rootDocument) {
  const model = createCounterModel(0);
  const elements = selectDomElements(rootDocument);
  const rerender = function () { render(model, elements); };
  bindEvents(model, elements, rerender);
  rerender();
}

document.addEventListener('DOMContentLoaded', function () { init(document); });


