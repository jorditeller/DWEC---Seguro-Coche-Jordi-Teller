class Poliza {
    constructor(gama, year, cobertura) {
        this._gama = gama;
        this._año = year;
        this._cobertura = cobertura;
        this._importeBase = 300;
        this._importeFinal = 0;
    }

    calcularSeguro() {
        let importe = this._importeBase;

        switch (this._gama) {
            case 'baja':
                importe += importe * 0.05;
                break;
            case 'media':
                importe += importe * 0.15;
                break;
            case 'alta':
                importe += importe * 0.30;
                break;
        }

        const añoActual = new Date().getFullYear();
        const antiguedad = añoActual - this._año;
        importe += importe * (antiguedad * 0.03);

        if (this._cobertura === 'Básico') {
            importe += importe * 0.30;
        } else if (this._cobertura === 'Completo') {
            importe += importe * 0.50;
        }

        this._importeFinal = Math.round(importe);
        return this._importeFinal;
    }

    get importeFinal() {
        return this._importeFinal;
    }

    get gama() {
        return this._gama;
    }

    get año() {
        return this._año;
    }

    get cobertura() {
        return this._cobertura;
    }
}