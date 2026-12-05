"use strict";
import fc from 'fast-check';
import Message from '../../lib/models/message.js';
import referee from '@sinonjs/referee';
const assert = referee.assert;

describe('models - Message - fuzz', function() {

  it('should return the original text when reversed twice', function () {
    fc.assert(
      fc.property(fc.string(), function (text) {
        const message = new Message(text);
        message.reverse();
        message.reverse();
        assert.equals(message.getText(), text);
      })
    );
  });

  it('should produce well-formed unicode when text contains any grapheme', function () {
    fc.assert(
      fc.property(fc.string({ unit: 'grapheme' }), function (text) {
        const message = new Message(text);
        message.reverse();
        assert.isTrue(message.getText().isWellFormed());
      })
    );
  });

  it('should not change text when upper case is applied twice', function () {
    fc.assert(
      fc.property(fc.string(), function (text) {
        const message = new Message(text);
        message.upper();
        const upperText = message.getText();
        message.upper();
        assert.equals(message.getText(), upperText);
      })
    );
  });
});
