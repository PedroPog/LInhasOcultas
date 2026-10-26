gdjs.Cena_32FloorCode = {};
gdjs.Cena_32FloorCode.localVariables = [];
gdjs.Cena_32FloorCode.idToCallbackMap = new Map();
gdjs.Cena_32FloorCode.GDMapTestObjects1= [];
gdjs.Cena_32FloorCode.GDMapTestObjects2= [];
gdjs.Cena_32FloorCode.GDMapTestObjects3= [];
gdjs.Cena_32FloorCode.GDMapTestObjects4= [];
gdjs.Cena_32FloorCode.GDMapTestObjects5= [];
gdjs.Cena_32FloorCode.GDMapTestColissionObjects1= [];
gdjs.Cena_32FloorCode.GDMapTestColissionObjects2= [];
gdjs.Cena_32FloorCode.GDMapTestColissionObjects3= [];
gdjs.Cena_32FloorCode.GDMapTestColissionObjects4= [];
gdjs.Cena_32FloorCode.GDMapTestColissionObjects5= [];
gdjs.Cena_32FloorCode.GDPlayerObjects1= [];
gdjs.Cena_32FloorCode.GDPlayerObjects2= [];
gdjs.Cena_32FloorCode.GDPlayerObjects3= [];
gdjs.Cena_32FloorCode.GDPlayerObjects4= [];
gdjs.Cena_32FloorCode.GDPlayerObjects5= [];
gdjs.Cena_32FloorCode.GDObstacleObjects1= [];
gdjs.Cena_32FloorCode.GDObstacleObjects2= [];
gdjs.Cena_32FloorCode.GDObstacleObjects3= [];
gdjs.Cena_32FloorCode.GDObstacleObjects4= [];
gdjs.Cena_32FloorCode.GDObstacleObjects5= [];
gdjs.Cena_32FloorCode.GDSensorObjects1= [];
gdjs.Cena_32FloorCode.GDSensorObjects2= [];
gdjs.Cena_32FloorCode.GDSensorObjects3= [];
gdjs.Cena_32FloorCode.GDSensorObjects4= [];
gdjs.Cena_32FloorCode.GDSensorObjects5= [];
gdjs.Cena_32FloorCode.GDInterativoObjects1= [];
gdjs.Cena_32FloorCode.GDInterativoObjects2= [];
gdjs.Cena_32FloorCode.GDInterativoObjects3= [];
gdjs.Cena_32FloorCode.GDInterativoObjects4= [];
gdjs.Cena_32FloorCode.GDInterativoObjects5= [];
gdjs.Cena_32FloorCode.GDDialogBoxObjects1= [];
gdjs.Cena_32FloorCode.GDDialogBoxObjects2= [];
gdjs.Cena_32FloorCode.GDDialogBoxObjects3= [];
gdjs.Cena_32FloorCode.GDDialogBoxObjects4= [];
gdjs.Cena_32FloorCode.GDDialogBoxObjects5= [];
gdjs.Cena_32FloorCode.GDDialogTextObjects1= [];
gdjs.Cena_32FloorCode.GDDialogTextObjects2= [];
gdjs.Cena_32FloorCode.GDDialogTextObjects3= [];
gdjs.Cena_32FloorCode.GDDialogTextObjects4= [];
gdjs.Cena_32FloorCode.GDDialogTextObjects5= [];
gdjs.Cena_32FloorCode.GDTransicaoObjects1= [];
gdjs.Cena_32FloorCode.GDTransicaoObjects2= [];
gdjs.Cena_32FloorCode.GDTransicaoObjects3= [];
gdjs.Cena_32FloorCode.GDTransicaoObjects4= [];
gdjs.Cena_32FloorCode.GDTransicaoObjects5= [];


gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32FloorCode.GDSensorObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32FloorCode.GDMapTestColissionObjects1});
gdjs.Cena_32FloorCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32FloorCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32FloorCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointX("")), (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointY("")) - 32, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32FloorCode.GDSensorObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32FloorCode.GDMapTestColissionObjects1});
gdjs.Cena_32FloorCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32FloorCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32FloorCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointX("")), (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointY("")) + 32, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32FloorCode.GDSensorObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32FloorCode.GDMapTestColissionObjects1});
gdjs.Cena_32FloorCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32FloorCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32FloorCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointX("")) - 32, (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointY("")), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32FloorCode.GDSensorObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32FloorCode.GDMapTestColissionObjects1});
gdjs.Cena_32FloorCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32FloorCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32FloorCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointX("")) + 32, (gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointY("")), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32FloorCode.eventsList4 = function(runtimeScene) {

{

/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


};gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32FloorCode.GDSensorObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDInterativoObjects1Objects = Hashtable.newFrom({"Interativo": gdjs.Cena_32FloorCode.GDInterativoObjects1});
gdjs.Cena_32FloorCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDInterativoObjects2, gdjs.Cena_32FloorCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDInterativoObjects3[i].getVariables().getFromIndex(3), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects3[k] = gdjs.Cena_32FloorCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDInterativoObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDInterativoObjects3[i].returnVariable(gdjs.Cena_32FloorCode.GDInterativoObjects3[i].getVariables().getFromIndex(3)).setBoolean(true);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects3[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32FloorCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32FloorCode.GDInterativoObjects3[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


{

/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariables().getFromIndex(3), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects2[k] = gdjs.Cena_32FloorCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects2[i].setString("O bau esta vazio.");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32FloorCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects4);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects4);
gdjs.copyArray(gdjs.Cena_32FloorCode.GDInterativoObjects3, gdjs.Cena_32FloorCode.GDInterativoObjects4);

{for(var i = 0, len = gdjs.Cena_32FloorCode.GDInterativoObjects4.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDInterativoObjects4[i].returnVariable(gdjs.Cena_32FloorCode.GDInterativoObjects4[i].getVariables().getFromIndex(2)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects4.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects4[i].setString("Voce usou a Chave Dourada e destrancou a porta! Pressione interagir de novo para entrar.");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects4.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects4[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects4.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects4[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects3[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32FloorCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32FloorCode.GDInterativoObjects3[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32FloorCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDInterativoObjects2, gdjs.Cena_32FloorCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDInterativoObjects3[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects3[k] = gdjs.Cena_32FloorCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32FloorCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariables().getFromIndex(2), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects2[k] = gdjs.Cena_32FloorCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects2[i].setString("A porta esta aberta! Entrando na casa...");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects2[i].hide(false);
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


};gdjs.Cena_32FloorCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDInterativoObjects1, gdjs.Cena_32FloorCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "bau" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects2[k] = gdjs.Cena_32FloorCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32FloorCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDInterativoObjects1, gdjs.Cena_32FloorCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "porta" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects2[k] = gdjs.Cena_32FloorCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32FloorCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDInterativoObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDInterativoObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDInterativoObjects1[i].getVariables().getFromIndex(0)) == "placa" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDInterativoObjects1[k] = gdjs.Cena_32FloorCode.GDInterativoObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDInterativoObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects1);
/* Reuse gdjs.Cena_32FloorCode.GDInterativoObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects1[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32FloorCode.GDInterativoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32FloorCode.GDInterativoObjects1[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32FloorCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDPlayerObjects1, gdjs.Cena_32FloorCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects2[k] = gdjs.Cena_32FloorCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointX("")),(( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointY("")) - 32);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDPlayerObjects1, gdjs.Cena_32FloorCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects2[k] = gdjs.Cena_32FloorCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointX("")),(( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointY("")) + 32);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDPlayerObjects1, gdjs.Cena_32FloorCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects2[k] = gdjs.Cena_32FloorCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointX("")) - 32,(( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointY("")));
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDPlayerObjects1, gdjs.Cena_32FloorCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects2[k] = gdjs.Cena_32FloorCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointX("")) + 32,(( gdjs.Cena_32FloorCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects2[0].getPointY("")));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32FloorCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDSensorObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDInterativoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32FloorCode.eventsList8(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Cena_32FloorCode.GDPlayerObjects1});
gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDTransicaoObjects1Objects = Hashtable.newFrom({"Transicao": gdjs.Cena_32FloorCode.GDTransicaoObjects1});
gdjs.Cena_32FloorCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDTransicaoObjects1, gdjs.Cena_32FloorCode.GDTransicaoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDTransicaoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDTransicaoObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDTransicaoObjects2[i].getVariables().getFromIndex(0)) == "mapa_teste" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDTransicaoObjects2[k] = gdjs.Cena_32FloorCode.GDTransicaoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDTransicaoObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena test", false);
}
}

}


{

gdjs.copyArray(gdjs.Cena_32FloorCode.GDTransicaoObjects1, gdjs.Cena_32FloorCode.GDTransicaoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDTransicaoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDTransicaoObjects2[i].getVariableString(gdjs.Cena_32FloorCode.GDTransicaoObjects2[i].getVariables().getFromIndex(0)) == "mapa_oeste" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDTransicaoObjects2[k] = gdjs.Cena_32FloorCode.GDTransicaoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDTransicaoObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena Oeste", false);
}
}

}


{

/* Reuse gdjs.Cena_32FloorCode.GDTransicaoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDTransicaoObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDTransicaoObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDTransicaoObjects1[i].getVariables().getFromIndex(0)) == "mapa_floor" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDTransicaoObjects1[k] = gdjs.Cena_32FloorCode.GDTransicaoObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDTransicaoObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena Floor", false);
}
}

}


};gdjs.Cena_32FloorCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) > 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects2[i].setX(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)));
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects2[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)));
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
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")) + 16, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, (( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")) + 16, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 640, 384, "", 0);
}
}

}


};gdjs.Cena_32FloorCode.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Tween").hasFinished("walk") ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].setX(Math.round((gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointX("")) / 32) * 32);
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].setY(Math.round((gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getPointY("")) / 32) * 32);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("up");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")),(( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")) - 32);
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("down");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")),(( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")) + 32);
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("left");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")) - 32,(( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")));
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)).setString("right");
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")) + 32,(( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")));
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2)).setNumber(0.1);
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
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(2)).setNumber(0.2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Up");
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Right");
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
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects1[i].hide();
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

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32FloorCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32FloorCode.GDPlayerObjects1[k] = gdjs.Cena_32FloorCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = k;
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
gdjs.Cena_32FloorCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32FloorCode.GDTransicaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDPlayerObjects1Objects, gdjs.Cena_32FloorCode.mapOfGDgdjs_9546Cena_959532FloorCode_9546GDTransicaoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32FloorCode.GDPlayerObjects1 */
/* Reuse gdjs.Cena_32FloorCode.GDTransicaoObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32FloorCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32FloorCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(1))));
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32FloorCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32FloorCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(2))));
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32FloorCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32FloorCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32FloorCode.GDDialogTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32FloorCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32FloorCode.GDSensorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32FloorCode.GDTransicaoObjects1);
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDSensorObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDInterativoObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDInterativoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDTransicaoObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDTransicaoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32FloorCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32FloorCode.GDDialogTextObjects1[i].hide();
}
}

{ //Subevents
gdjs.Cena_32FloorCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32FloorCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), (( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointX("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), (( gdjs.Cena_32FloorCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32FloorCode.GDPlayerObjects1[0].getPointY("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 640, 384, "", 0);
}
}

}


};

gdjs.Cena_32FloorCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32FloorCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects5.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects5.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects5.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects5.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects1.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects2.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects3.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects4.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects5.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects5.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects5.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects5.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects5.length = 0;

gdjs.Cena_32FloorCode.eventsList12(runtimeScene);
gdjs.Cena_32FloorCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32FloorCode.GDMapTestObjects5.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32FloorCode.GDMapTestColissionObjects5.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32FloorCode.GDPlayerObjects5.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32FloorCode.GDObstacleObjects5.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects1.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects2.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects3.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects4.length = 0;
gdjs.Cena_32FloorCode.GDSensorObjects5.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32FloorCode.GDInterativoObjects5.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32FloorCode.GDDialogBoxObjects5.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32FloorCode.GDDialogTextObjects5.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32FloorCode.GDTransicaoObjects5.length = 0;


return;

}

gdjs['Cena_32FloorCode'] = gdjs.Cena_32FloorCode;
