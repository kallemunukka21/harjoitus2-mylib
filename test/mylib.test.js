import { expect } from 'chai';
import * as mylib from '../mylib.js';

describe('Mylib Laskutoimitukset', function() {

    // Suoritetaan kerran ennen testejä
    before(function() {
        console.log("\n--- Aloitetaan yksikkötestit ---");
    });

    // Suoritetaan kerran testien jälkeen
    after(function() {
        console.log("--- Testit suoritettu loppuun ---");
    });

    it('pitäisi laskea summa oikein', function() {
        expect(mylib.add(1, 2)).to.equal(3);
    });

    it('pitäisi laskea erotus oikein', function() {
        expect(mylib.subtract(5, 2)).to.equal(3);
    });

    it('pitäisi laskea tulo oikein', function() {
        expect(mylib.multiply(3, 3)).to.equal(9);
    });

    it('pitäisi laskea jako oikein', function() {
        expect(mylib.divide(10, 2)).to.equal(5);
    });

    it('pitäisi heittää virhe kun jaetaan nollalla', function() {
        expect(() => mylib.divide(10, 0)).to.throw("ZeroDivisionError");
    });
});