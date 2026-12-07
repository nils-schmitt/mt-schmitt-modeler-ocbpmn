import {
  bootstrapModeler,
  inject
} from 'test/TestHelper';

import coreModule from 'lib/core';
import modelingModule from 'lib/features/modeling';
import replaceModule from 'lib/features/replace';
import drilldownModule from 'lib/features/drilldown';

describe('features/modeling/behavior - subprocess planes', function() {

  var diagramXML = require('./DrilldownOverlayBehaviorSpec.bpmn');

  beforeEach(bootstrapModeler(diagramXML, {
    modules: [
      coreModule,
      modelingModule,
      replaceModule,
      drilldownModule
    ]
  }));


  it('should not create drilldown overlays for existing subprocesses',
    inject(function(elementRegistry, overlays) {

      var subprocesses = [
        elementRegistry.get('Subprocess_empty'),
        elementRegistry.get('Subprocess_with_content'),
        elementRegistry.get('Subprocess_expanded')
      ];

      subprocesses.forEach(function(subprocess) {
        expect(overlays.get({ element: subprocess, type: 'drilldown' })).to.be.empty;
      });
    })
  );


  it('should not create drilldown overlays for new collapsed subprocesses',
    inject(function(elementFactory, modeling, canvas, overlays) {

      var subprocess = elementFactory.createShape({
        type: 'bpmn:SubProcess',
        isExpanded: false
      });

      modeling.createShape(subprocess, { x: 300, y: 300 }, canvas.getRootElement());

      expect(overlays.get({ element: subprocess, type: 'drilldown' })).to.be.empty;
    })
  );


  it('should not create drilldown overlays when collapsing a subprocess',
    inject(function(elementRegistry, modeling, overlays) {

      var subprocess = elementRegistry.get('Subprocess_expanded');

      modeling.toggleCollapse(subprocess);

      expect(overlays.get({ element: subprocess, type: 'drilldown' })).to.be.empty;
    })
  );

});
