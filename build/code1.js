gdjs.Cena_32OesteCode = {};
gdjs.Cena_32OesteCode.localVariables = [];
gdjs.Cena_32OesteCode.idToCallbackMap = new Map();
gdjs.Cena_32OesteCode.GDMapTestObjects1= [];
gdjs.Cena_32OesteCode.GDMapTestObjects2= [];
gdjs.Cena_32OesteCode.GDMapTestObjects3= [];
gdjs.Cena_32OesteCode.GDMapTestObjects4= [];
gdjs.Cena_32OesteCode.GDMapTestObjects5= [];
gdjs.Cena_32OesteCode.GDMapTestColissionObjects1= [];
gdjs.Cena_32OesteCode.GDMapTestColissionObjects2= [];
gdjs.Cena_32OesteCode.GDMapTestColissionObjects3= [];
gdjs.Cena_32OesteCode.GDMapTestColissionObjects4= [];
gdjs.Cena_32OesteCode.GDMapTestColissionObjects5= [];
gdjs.Cena_32OesteCode.GDPlayerObjects1= [];
gdjs.Cena_32OesteCode.GDPlayerObjects2= [];
gdjs.Cena_32OesteCode.GDPlayerObjects3= [];
gdjs.Cena_32OesteCode.GDPlayerObjects4= [];
gdjs.Cena_32OesteCode.GDPlayerObjects5= [];
gdjs.Cena_32OesteCode.GDObstacleObjects1= [];
gdjs.Cena_32OesteCode.GDObstacleObjects2= [];
gdjs.Cena_32OesteCode.GDObstacleObjects3= [];
gdjs.Cena_32OesteCode.GDObstacleObjects4= [];
gdjs.Cena_32OesteCode.GDObstacleObjects5= [];
gdjs.Cena_32OesteCode.GDSensorObjects1= [];
gdjs.Cena_32OesteCode.GDSensorObjects2= [];
gdjs.Cena_32OesteCode.GDSensorObjects3= [];
gdjs.Cena_32OesteCode.GDSensorObjects4= [];
gdjs.Cena_32OesteCode.GDSensorObjects5= [];
gdjs.Cena_32OesteCode.GDInterativoObjects1= [];
gdjs.Cena_32OesteCode.GDInterativoObjects2= [];
gdjs.Cena_32OesteCode.GDInterativoObjects3= [];
gdjs.Cena_32OesteCode.GDInterativoObjects4= [];
gdjs.Cena_32OesteCode.GDInterativoObjects5= [];
gdjs.Cena_32OesteCode.GDDialogBoxObjects1= [];
gdjs.Cena_32OesteCode.GDDialogBoxObjects2= [];
gdjs.Cena_32OesteCode.GDDialogBoxObjects3= [];
gdjs.Cena_32OesteCode.GDDialogBoxObjects4= [];
gdjs.Cena_32OesteCode.GDDialogBoxObjects5= [];
gdjs.Cena_32OesteCode.GDDialogTextObjects1= [];
gdjs.Cena_32OesteCode.GDDialogTextObjects2= [];
gdjs.Cena_32OesteCode.GDDialogTextObjects3= [];
gdjs.Cena_32OesteCode.GDDialogTextObjects4= [];
gdjs.Cena_32OesteCode.GDDialogTextObjects5= [];
gdjs.Cena_32OesteCode.GDTransicaoObjects1= [];
gdjs.Cena_32OesteCode.GDTransicaoObjects2= [];
gdjs.Cena_32OesteCode.GDTransicaoObjects3= [];
gdjs.Cena_32OesteCode.GDTransicaoObjects4= [];
gdjs.Cena_32OesteCode.GDTransicaoObjects5= [];


gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32OesteCode.GDSensorObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32OesteCode.GDMapTestColissionObjects1});
gdjs.Cena_32OesteCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32OesteCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32OesteCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointX("")), (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointY("")) - 32, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32OesteCode.GDSensorObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32OesteCode.GDMapTestColissionObjects1});
gdjs.Cena_32OesteCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32OesteCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32OesteCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointX("")), (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointY("")) + 32, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32OesteCode.GDSensorObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32OesteCode.GDMapTestColissionObjects1});
gdjs.Cena_32OesteCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32OesteCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32OesteCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointX("")) - 32, (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointY("")), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32OesteCode.GDSensorObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32OesteCode.GDMapTestColissionObjects1});
gdjs.Cena_32OesteCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32OesteCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32OesteCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointX("")) + 32, (gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointY("")), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32OesteCode.eventsList4 = function(runtimeScene) {

{

/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


};gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32OesteCode.GDSensorObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDInterativoObjects1Objects = Hashtable.newFrom({"Interativo": gdjs.Cena_32OesteCode.GDInterativoObjects1});
gdjs.Cena_32OesteCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDInterativoObjects2, gdjs.Cena_32OesteCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDInterativoObjects3[i].getVariables().getFromIndex(3), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects3[k] = gdjs.Cena_32OesteCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDInterativoObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDInterativoObjects3[i].returnVariable(gdjs.Cena_32OesteCode.GDInterativoObjects3[i].getVariables().getFromIndex(3)).setBoolean(true);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects3[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32OesteCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32OesteCode.GDInterativoObjects3[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


{

/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariables().getFromIndex(3), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects2[k] = gdjs.Cena_32OesteCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects2[i].setString("O bau esta vazio.");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32OesteCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects4);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects4);
gdjs.copyArray(gdjs.Cena_32OesteCode.GDInterativoObjects3, gdjs.Cena_32OesteCode.GDInterativoObjects4);

{for(var i = 0, len = gdjs.Cena_32OesteCode.GDInterativoObjects4.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDInterativoObjects4[i].returnVariable(gdjs.Cena_32OesteCode.GDInterativoObjects4[i].getVariables().getFromIndex(2)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects4.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects4[i].setString("Voce usou a Chave Dourada e destrancou a porta! Pressione interagir de novo para entrar.");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects4.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects4[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects4.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects4[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects3[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32OesteCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32OesteCode.GDInterativoObjects3[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32OesteCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDInterativoObjects2, gdjs.Cena_32OesteCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDInterativoObjects3[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects3[k] = gdjs.Cena_32OesteCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32OesteCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariables().getFromIndex(2), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects2[k] = gdjs.Cena_32OesteCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects2[i].setString("A porta esta aberta! Entrando na casa...");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(320);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(320);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena Floor", false);
}
}

}


};gdjs.Cena_32OesteCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDInterativoObjects1, gdjs.Cena_32OesteCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "bau" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects2[k] = gdjs.Cena_32OesteCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32OesteCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDInterativoObjects1, gdjs.Cena_32OesteCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "porta" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects2[k] = gdjs.Cena_32OesteCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32OesteCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDInterativoObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDInterativoObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDInterativoObjects1[i].getVariables().getFromIndex(0)) == "placa" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDInterativoObjects1[k] = gdjs.Cena_32OesteCode.GDInterativoObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDInterativoObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects1);
/* Reuse gdjs.Cena_32OesteCode.GDInterativoObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects1[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32OesteCode.GDInterativoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32OesteCode.GDInterativoObjects1[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32OesteCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDPlayerObjects1, gdjs.Cena_32OesteCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects2[k] = gdjs.Cena_32OesteCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointX("")),(( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointY("")) - 32);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDPlayerObjects1, gdjs.Cena_32OesteCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects2[k] = gdjs.Cena_32OesteCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointX("")),(( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointY("")) + 32);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDPlayerObjects1, gdjs.Cena_32OesteCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects2[k] = gdjs.Cena_32OesteCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointX("")) - 32,(( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointY("")));
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDPlayerObjects1, gdjs.Cena_32OesteCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects2[k] = gdjs.Cena_32OesteCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointX("")) + 32,(( gdjs.Cena_32OesteCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects2[0].getPointY("")));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32OesteCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDSensorObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDInterativoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32OesteCode.eventsList8(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Cena_32OesteCode.GDPlayerObjects1});
gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDTransicaoObjects1Objects = Hashtable.newFrom({"Transicao": gdjs.Cena_32OesteCode.GDTransicaoObjects1});
gdjs.Cena_32OesteCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDTransicaoObjects1, gdjs.Cena_32OesteCode.GDTransicaoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDTransicaoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDTransicaoObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDTransicaoObjects2[i].getVariables().getFromIndex(0)) == "mapa_teste" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDTransicaoObjects2[k] = gdjs.Cena_32OesteCode.GDTransicaoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDTransicaoObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena test", false);
}
}

}


{

gdjs.copyArray(gdjs.Cena_32OesteCode.GDTransicaoObjects1, gdjs.Cena_32OesteCode.GDTransicaoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDTransicaoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDTransicaoObjects2[i].getVariableString(gdjs.Cena_32OesteCode.GDTransicaoObjects2[i].getVariables().getFromIndex(0)) == "mapa_oeste" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDTransicaoObjects2[k] = gdjs.Cena_32OesteCode.GDTransicaoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDTransicaoObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena Oeste", false);
}
}

}


{

/* Reuse gdjs.Cena_32OesteCode.GDTransicaoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDTransicaoObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDTransicaoObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDTransicaoObjects1[i].getVariables().getFromIndex(0)) == "mapa_floor" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDTransicaoObjects1[k] = gdjs.Cena_32OesteCode.GDTransicaoObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDTransicaoObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena Floor", false);
}
}

}


};gdjs.Cena_32OesteCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) > 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects2[i].setX(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)));
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects2[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")) + 16, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, (( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")) + 16, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 640, 384, "", 0);
}
}

}


};gdjs.Cena_32OesteCode.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Tween").hasFinished("walk") ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].setX(Math.round((gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointX("")) / 32) * 32);
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].setY(Math.round((gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getPointY("")) / 32) * 32);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("up");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")),(( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")) - 32);
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("down");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")),(( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")) + 32);
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("left");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")) - 32,(( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")));
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("right");
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")) + 32,(( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")));
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2)).setNumber(0.1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(2)).setNumber(0.2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Up");
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "z");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12037492);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects1[i].hide();
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "z");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32OesteCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32OesteCode.GDPlayerObjects1[k] = gdjs.Cena_32OesteCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "z");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12044980);
}
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32OesteCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32OesteCode.GDTransicaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDPlayerObjects1Objects, gdjs.Cena_32OesteCode.mapOfGDgdjs_9546Cena_959532OesteCode_9546GDTransicaoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32OesteCode.GDPlayerObjects1 */
/* Reuse gdjs.Cena_32OesteCode.GDTransicaoObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32OesteCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32OesteCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(1))));
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32OesteCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32OesteCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(2))));
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32OesteCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32OesteCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32OesteCode.GDDialogTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32OesteCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32OesteCode.GDSensorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32OesteCode.GDTransicaoObjects1);
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDSensorObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDInterativoObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDInterativoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDTransicaoObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDTransicaoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32OesteCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32OesteCode.GDDialogTextObjects1[i].hide();
}
}

{ //Subevents
gdjs.Cena_32OesteCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32OesteCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), (( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointX("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), (( gdjs.Cena_32OesteCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32OesteCode.GDPlayerObjects1[0].getPointY("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 640, 384, "", 0);
}
}

}


};

gdjs.Cena_32OesteCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32OesteCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects5.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects5.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects5.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects5.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects1.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects2.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects3.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects4.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects5.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects5.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects5.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects5.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects5.length = 0;

gdjs.Cena_32OesteCode.eventsList12(runtimeScene);
gdjs.Cena_32OesteCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32OesteCode.GDMapTestObjects5.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32OesteCode.GDMapTestColissionObjects5.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32OesteCode.GDPlayerObjects5.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32OesteCode.GDObstacleObjects5.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects1.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects2.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects3.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects4.length = 0;
gdjs.Cena_32OesteCode.GDSensorObjects5.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32OesteCode.GDInterativoObjects5.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32OesteCode.GDDialogBoxObjects5.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32OesteCode.GDDialogTextObjects5.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32OesteCode.GDTransicaoObjects5.length = 0;


return;

}

gdjs['Cena_32OesteCode'] = gdjs.Cena_32OesteCode;
