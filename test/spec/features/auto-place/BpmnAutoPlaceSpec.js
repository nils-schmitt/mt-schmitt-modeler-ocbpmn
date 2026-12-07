import {
  bootstrapModeler,
  inject
} from 'test/TestHelper';

import autoPlaceModule from 'lib/features/auto-place';
import coreModule from 'lib/core';
import labelEditingModule from 'lib/features/label-editing';
import modelingModule from 'lib/features/modeling';
import selectionModule from 'diagram-js/lib/features/selection';

import { getBusinessObject } from '../../../../lib/util/ModelUtil';


describe('features/auto-place', function() {

  describe('element placement', function() {

    var diagramXML = require('./BpmnAutoPlace.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule
      ]
    }));


    describe('should place bpmn:FlowNode', function() {

      it('at default distance after START_EVENT_1', autoPlace({
        element: 'bpmn:Task',
        behind: 'START_EVENT_1',
        expectedBounds: { x: 1134, y: 432, width: 100, height: 80 }
      }));


      it('at incoming distance after TASK_0', autoPlace({
        element: 'bpmn:Task',
        behind: 'TASK_0',
        expectedBounds: { x: 321, y: 247, width: 100, height: 80 }
      }));


      it('at incoming distance / quorum after TASK_5', autoPlace({
        element: 'bpmn:Task',
        behind: 'TASK_5',
        expectedBounds: { x: 321, y: 571, width: 100, height: 80 }
      }));


      it('at existing outgoing / below TASK_2', autoPlace({
        element: 'bpmn:Task',
        behind: 'TASK_1',
        expectedBounds: { x: 321, y: 420, width: 100, height: 80 }
      }));


      it('ignoring existing, far away outgoing of TASK_3', autoPlace({
        element: 'bpmn:Task',
        behind: 'TASK_3',
        expectedBounds: { x: 969, y: 357, width: 100, height: 80 }
      }));


      it('behind bpmn:SubProcess', autoPlace({
        element: 'bpmn:Task',
        behind: 'SUBPROCESS_1',
        expectedBounds: { x: 850, y: 658, width: 100, height: 80 }
      }));


      it('after TASK_6', autoPlace({
        element: 'bpmn:Task',
        behind: 'TASK_6',
        expectedBounds: { x: 750, y: 600, width: 100, height: 80 }
      }));

    });


    describe('should place bpmn:DataStoreReference', function() {

      it('bottom right of source', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'TASK_2',
        expectedBounds: { x: 389, y: 420, width: 50, height: 50 }
      }));


      it('next to existing', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'TASK_3',
        expectedBounds: { x: 706, y: 297, width: 50, height: 50 }
      }));

    });


    describe('should place bpmn:TextAnnotation', function() {

      it('top right of source', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'TASK_2',
        expectedBounds: { x: 629, y: 370, width: 100, height: 30 }
      }));


      it('above existing', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'TASK_3',
        expectedBounds: { x: 996, y: 307, width: 100, height: 30 }
      }));


      describe('on connection', function() {

        it('top right', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'SequenceFlow_1',
          expectedBounds: { x: 500, y: 365, width: 100, height: 30 }
        }));


        it('above existing', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'SequenceFlow_1',
          expectedBounds: { x: 500, y: 365, width: 100, height: 30 }
        }));

      });


      describe('on messageflow', function() {

        it('bottom right', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'MessageFlow_1',
          expectedBounds: { x: 579, y: 580, width: 100, height: 30 }
        }));


        it('next to existing', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'MessageFlow_1',
          expectedBounds: { x: 579, y: 580, width: 100, height: 30 }
        }));

      });

    });

  });


  describe('vertical element placement', function() {

    var diagramXML = require('./BpmnAutoPlace.vertical.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule
      ]
    }));


    describe('should place bpmn:FlowNode', function() {

      it('at default distance after Start Event', autoPlace({
        element: 'bpmn:Task',
        behind: 'Start_Event',
        expectedBounds: { x: 570, y: 1088, width: 100, height: 80 }
      }));


      it('at incoming distance after V_Task_0', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_Task_0',
        expectedBounds: { x: 260, y: 422, width: 100, height: 80 }
      }));


      it('at incoming distance / quorum after V_Task_5', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_Task_5',
        expectedBounds: { x: 590, y: 452, width: 100, height: 80 }
      }));


      it('at existing outgoing / right of V_Task_2', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_Task_1',
        expectedBounds: { x: 530, y: 422, width: 100, height: 80 }
      }));


      it('ignoring existing, far away outgoing of V_Task_3', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_Task_3',
        expectedBounds: { x: 320, y: 890, width: 100, height: 80 }
      }));


      it('behind bpmn:SubProcess', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_Sub_Process_1',
        expectedBounds: { x: 699, y: 930, width: 100, height: 80 }
      }));


      it('below V_TASK_6', autoPlace({
        element: 'bpmn:Task',
        behind: 'V_TASK_6',
        expectedBounds: { x: 700, y: 730, width: 100, height: 80 }
      }));

    });


    describe('should place bpmn:DataStoreReference', function() {

      it('bottom right of source', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'V_Task_2',
        expectedBounds: { x: 310, y: 520, width: 50, height: 50 }
      }));


      it('next to existing', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'V_Task_3',
        expectedBounds: { x: 230, y: 915, width: 50, height: 50 }
      }));

    });


    describe('should place bpmn:TextAnnotation', function() {

      it('bottom right of source', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'V_Task_2',
        expectedBounds: { x: 550, y: 530, width: 100, height: 30 }
      }));


      it('right of existing', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'V_Task_3',
        expectedBounds: { x: 600, y: 840, width: 100, height: 30 }
      }));


      describe('on connection', function() {

        it('bottom right', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'SequenceFlow_1',
          expectedBounds: { x: 500, y: 445, width: 100, height: 30 }
        }));


        it('right of existing', autoPlace({
          element: 'bpmn:TextAnnotation',
          behind: 'SequenceFlow_1',
          expectedBounds: { x: 500, y: 445, width: 100, height: 30 }
        }));

      });

    });

  });


  describe('integration', function() {

    var diagramXML = require('./BpmnAutoPlace.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        autoPlaceModule,
        coreModule,
        labelEditingModule,
        modelingModule,
        selectionModule
      ]
    }));


    it('should complete direct edit on autoPlace', inject(
      function(autoPlace, directEditing, elementFactory, elementRegistry) {

        // given
        var element = elementFactory.createShape({ type: 'bpmn:Task' });

        var source = elementRegistry.get('TASK_2');

        directEditing.activate(source);

        directEditing._textbox.content.textContent = 'foo';

        // when
        autoPlace.append(source, element);

        // then
        expect(getBusinessObject(source).name).to.equal('foo');
      }
    ));


    it('should select + direct edit on autoPlace', inject(
      function(autoPlace, elementRegistry, elementFactory, selection, directEditing) {

        // given
        var element = elementFactory.createShape({ type: 'bpmn:Task' });

        var source = elementRegistry.get('TASK_2');

        // when
        var newShape = autoPlace.append(source, element);

        // then
        expect(selection.get()).to.eql([ newShape ]);

        expect(directEditing.isActive()).to.be.true;
        expect(directEditing._active.element).to.equal(newShape);
      }
    ));

  });


  describe('multi connection handling', function() {

    var diagramXML = require('./BpmnAutoPlace.multi-connection.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule,
        labelEditingModule
      ]
    }));

  });


  describe('vertical multi connection handling', function() {

    var diagramXML = require('./BpmnAutoPlace.vertical.multi-connection.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule,
        labelEditingModule
      ]
    }));

  });


  describe('boundary event connection handling', function() {

    var diagramXML = require('./BpmnAutoPlace.boundary-events.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule
      ]
    }));


    it('should place bottom right of BOUNDARY_BOTTOM', autoPlace({
      element: 'bpmn:Task',
      behind: 'BOUNDARY_BOTTOM',
      expectedBounds: { x: 123, y: 241, width: 100, height: 80 }
    }));


    it('should place bottom right of BOUNDARY_SUBPROCESS_BOTTOM', autoPlace({
      element: 'bpmn:Task',
      behind: 'BOUNDARY_SUBPROCESS_BOTTOM',
      expectedBounds: { x: 160, y: 523, width: 100, height: 80 }
    }));


    it('should place top right of BOUNDARY_TOP', autoPlace({
      element: 'bpmn:Task',
      behind: 'BOUNDARY_TOP',
      expectedBounds: { x: 124, y: 161, width: 100, height: 80 }
    }));


    it('should place top right of BOUNDARY_TOP_RIGHT without infinite loop', autoPlace({
      element: 'bpmn:Task',
      behind: 'BOUNDARY_TOP_RIGHT',
      expectedBounds: { x: 355, y: 161, width: 100, height: 80 }
    }));


    it('should place top right of BOUNDARY_SUBPROCESS_TOP', autoPlace({
      element: 'bpmn:Task',
      behind: 'BOUNDARY_SUBPROCESS_TOP',
      expectedBounds: { x: 157, y: 382, width: 100, height: 80 }
    }));

  });


  describe('vertical boundary event connection handling', function() {

    var diagramXML = require('./BpmnAutoPlace.vertical.boundary-events.bpmn');

    beforeEach(bootstrapModeler(diagramXML, {
      modules: [
        coreModule,
        modelingModule,
        autoPlaceModule,
        selectionModule
      ]
    }));


    it('should place bottom right of V_BOUNDARY_RIGHT', autoPlace({
      element: 'bpmn:Task',
      behind: 'V_BOUNDARY_RIGHT',
      expectedBounds: { x: 330, y: 268, width: 100, height: 80 }
    }));


    it('should place bottom right of V_BOUNDARY_SUBPROCESS_RIGHT', autoPlace({
      element: 'bpmn:Task',
      behind: 'V_BOUNDARY_SUBPROCESS_RIGHT',
      expectedBounds: { x: 650, y: 278, width: 100, height: 80 }
    }));


    it('should place bottom left of V_BOUNDARY_LEFT', autoPlace({
      element: 'bpmn:Task',
      behind: 'V_BOUNDARY_LEFT',
      expectedBounds: { x: 230, y: 268, width: 100, height: 80 }
    }));


    it('should place bottom left of V_BOUNDARY_BOTTOM_LEFT', autoPlace({
      element: 'bpmn:Task',
      behind: 'V_BOUNDARY_BOTTOM_LEFT',
      expectedBounds: { x: 230, y: 438, width: 100, height: 80 }
    }));


    it('should place bottom left of V_BOUNDARY_SUBPROCESS_LEFT', autoPlace({
      element: 'bpmn:Task',
      behind: 'V_BOUNDARY_SUBPROCESS_LEFT',
      expectedBounds: { x: 510, y: 278, width: 100, height: 80 }
    }));

  });


  describe('nested element placement', function() {

    describe('in collapsed subprocess', function() {

      var diagramXML = require('./BpmnAutoPlace.subprocess.bpmn');

      beforeEach(bootstrapModeler(diagramXML, {
        modules: [
          coreModule,
          modelingModule,
          autoPlaceModule
        ]
      }));

      beforeEach(inject(function(canvas) {
        canvas.setRootElement(canvas.findRoot('Sub_Process_plane'));
      }));


      it('should place node horizontally after Nested_Start_Event', autoPlace({
        element: 'bpmn:Task',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 147, y: 165, width: 100, height: 80 }
      }));


      it('should place annotation horizontally above Nested_Start_Event', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 265, y: 115, width: 100, height: 30 }
      }));


      it('should place data store horizontally below Nested_Start_Event', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 89, y: 105, width: 50, height: 50 }
      }));

    });


    describe('in collapsed horizontal subprocess', function() {

      var diagramXML = require('./BpmnAutoPlace.subprocess.horizontal.bpmn');

      beforeEach(bootstrapModeler(diagramXML, {
        modules: [
          coreModule,
          modelingModule,
          autoPlaceModule
        ]
      }));

      beforeEach(inject(function(canvas) {
        canvas.setRootElement(canvas.findRoot('Sub_Process_plane'));
      }));


      it('should place node horizontally after Nested_Start_Event', autoPlace({
        element: 'bpmn:Task',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 147, y: 185, width: 100, height: 80 }
      }));


      it('should place annotation horizontally above Nested_Start_Event', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 265, y: 135, width: 100, height: 30 }
      }));


      it('should place data store horizontally below Nested_Start_Event', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 89, y: 125, width: 50, height: 50 }
      }));

    });


    describe('in collapsed vertical subprocess', function() {

      var diagramXML = require('./BpmnAutoPlace.subprocess.vertical.bpmn');

      beforeEach(bootstrapModeler(diagramXML, {
        modules: [
          coreModule,
          modelingModule,
          autoPlaceModule
        ]
      }));

      beforeEach(inject(function(canvas) {
        canvas.setRootElement(canvas.findRoot('Sub_Process_plane'));
      }));


      it('should place node vertically after Nested_Start_Event', autoPlace({
        element: 'bpmn:Task',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 127, y: 165, width: 100, height: 80 }
      }));


      it('should place annotation vertically right of Nested_Start_Event', autoPlace({
        element: 'bpmn:TextAnnotation',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 245, y: 115, width: 100, height: 30 }
      }));


      it('should place data store vertically left of Nested_Start_Event', autoPlace({
        element: 'bpmn:DataStoreReference',
        behind: 'Nested_Start_Event',
        expectedBounds: { x: 69, y: 105, width: 50, height: 50 }
      }));

    });

  });

});


// helpers //////////

function autoPlace(cfg) {

  var element = cfg.element,
      behind = cfg.behind,
      expectedBounds = cfg.expectedBounds;

  return inject(function(autoPlace, elementRegistry, elementFactory) {

    var sourceEl = elementRegistry.get(behind);

    // assume
    expect(sourceEl).to.exist;

    if (typeof element === 'string') {
      element = { type: element };
    }

    var shape = elementFactory.createShape(element);

    // when
    var placedShape = autoPlace.append(sourceEl, shape);

    // then
    expect(placedShape).to.have.bounds(expectedBounds);
  });
}
