(function(global){
'use strict';

const CANONICAL_GATE='https://davidwise01.github.io/aci/containment/gate.js';

class CubiContainmentRuntime {
  constructor(){
    if(!global.ACIContainment) throw new Error('ACI containment gate not loaded: '+CANONICAL_GATE);
    this.gate=global.ACIContainment.ContainmentGate.forSystem('CUBIS');
    this.faces=['top','bottom','left','right','front','back'];
  }

  async boot(){
    await this.gate.defineContainment(this.faces);
    await this.gate.witness('anchor',true);
    await this.gate.witness('witness',true);
    await this.gate.witness('coherence',false);
    await this.gate.armPlasma();
    await this.gate.ignitePlasma();
    return this.gate.snapshot();
  }

  async allow(){
    const active=this.gate.phase===global.ACIContainment.Phase.PLASMA_ACTIVE;
    return active && await this.gate.guard();
  }

  async snapshot(){ return this.gate.snapshot(); }

  async quench(reason='manual cubi quench'){
    await this.gate.quench(reason);
    return this.gate.snapshot();
  }
}

global.CubiContainmentRuntime=CubiContainmentRuntime;
global.CUBIS_CANONICAL_GATE=CANONICAL_GATE;
})(typeof window!=='undefined'?window:globalThis);
