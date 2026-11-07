gdjs.Cena_32StreetCode = {};
gdjs.Cena_32StreetCode.localVariables = [];
gdjs.Cena_32StreetCode.idToCallbackMap = new Map();
gdjs.Cena_32StreetCode.GDPlayerObjects1_1final = [];

gdjs.Cena_32StreetCode.GDMapTestObjects1= [];
gdjs.Cena_32StreetCode.GDMapTestObjects2= [];
gdjs.Cena_32StreetCode.GDMapTestObjects3= [];
gdjs.Cena_32StreetCode.GDMapTestObjects4= [];
gdjs.Cena_32StreetCode.GDMapTestColissionObjects1= [];
gdjs.Cena_32StreetCode.GDMapTestColissionObjects2= [];
gdjs.Cena_32StreetCode.GDMapTestColissionObjects3= [];
gdjs.Cena_32StreetCode.GDMapTestColissionObjects4= [];
gdjs.Cena_32StreetCode.GDPlayerObjects1= [];
gdjs.Cena_32StreetCode.GDPlayerObjects2= [];
gdjs.Cena_32StreetCode.GDPlayerObjects3= [];
gdjs.Cena_32StreetCode.GDPlayerObjects4= [];
gdjs.Cena_32StreetCode.GDObstacleObjects1= [];
gdjs.Cena_32StreetCode.GDObstacleObjects2= [];
gdjs.Cena_32StreetCode.GDObstacleObjects3= [];
gdjs.Cena_32StreetCode.GDObstacleObjects4= [];
gdjs.Cena_32StreetCode.GDSensorObjects1= [];
gdjs.Cena_32StreetCode.GDSensorObjects2= [];
gdjs.Cena_32StreetCode.GDSensorObjects3= [];
gdjs.Cena_32StreetCode.GDSensorObjects4= [];
gdjs.Cena_32StreetCode.GDInterativoObjects1= [];
gdjs.Cena_32StreetCode.GDInterativoObjects2= [];
gdjs.Cena_32StreetCode.GDInterativoObjects3= [];
gdjs.Cena_32StreetCode.GDInterativoObjects4= [];
gdjs.Cena_32StreetCode.GDDialogBoxObjects1= [];
gdjs.Cena_32StreetCode.GDDialogBoxObjects2= [];
gdjs.Cena_32StreetCode.GDDialogBoxObjects3= [];
gdjs.Cena_32StreetCode.GDDialogBoxObjects4= [];
gdjs.Cena_32StreetCode.GDDialogTextObjects1= [];
gdjs.Cena_32StreetCode.GDDialogTextObjects2= [];
gdjs.Cena_32StreetCode.GDDialogTextObjects3= [];
gdjs.Cena_32StreetCode.GDDialogTextObjects4= [];
gdjs.Cena_32StreetCode.GDTransicaoObjects1= [];
gdjs.Cena_32StreetCode.GDTransicaoObjects2= [];
gdjs.Cena_32StreetCode.GDTransicaoObjects3= [];
gdjs.Cena_32StreetCode.GDTransicaoObjects4= [];
gdjs.Cena_32StreetCode.GDFadeObjects1= [];
gdjs.Cena_32StreetCode.GDFadeObjects2= [];
gdjs.Cena_32StreetCode.GDFadeObjects3= [];
gdjs.Cena_32StreetCode.GDFadeObjects4= [];
gdjs.Cena_32StreetCode.GDSombraObjects1= [];
gdjs.Cena_32StreetCode.GDSombraObjects2= [];
gdjs.Cena_32StreetCode.GDSombraObjects3= [];
gdjs.Cena_32StreetCode.GDSombraObjects4= [];
gdjs.Cena_32StreetCode.GDLuzLanternaObjects1= [];
gdjs.Cena_32StreetCode.GDLuzLanternaObjects2= [];
gdjs.Cena_32StreetCode.GDLuzLanternaObjects3= [];
gdjs.Cena_32StreetCode.GDLuzLanternaObjects4= [];


gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32StreetCode.GDSensorObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDTransicaoObjects1Objects = Hashtable.newFrom({"Transicao": gdjs.Cena_32StreetCode.GDTransicaoObjects1});
gdjs.Cena_32StreetCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Cena_32StreetCode.GDSensorObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32StreetCode.GDTransicaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDTransicaoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDTransicaoObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(1))));
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(2))));
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(5), true);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDTransicaoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDTransicaoObjects1[0].getVariables()).getFromIndex(0))));
}
}

}


};gdjs.Cena_32StreetCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("")) + 8,(( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("")) + 16);
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32StreetCode.GDSensorObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDMapTestColissionObjects1Objects = Hashtable.newFrom({"MapTestColission": gdjs.Cena_32StreetCode.GDMapTestColissionObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32StreetCode.GDSensorObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDInterativoObjects1Objects = Hashtable.newFrom({"Interativo": gdjs.Cena_32StreetCode.GDInterativoObjects1});
gdjs.Cena_32StreetCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32StreetCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("MapTest"), gdjs.Cena_32StreetCode.GDMapTestObjects1);
gdjs.copyArray(runtimeScene.getObjects("MapTestColission"), gdjs.Cena_32StreetCode.GDMapTestColissionObjects1);
/* Reuse gdjs.Cena_32StreetCode.GDSensorObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cena_32StreetCode.GDSensorObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDSensorObjects1[0].getPointX("")) >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cena_32StreetCode.GDSensorObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDSensorObjects1[0].getPointX("")) + 16 <= (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cena_32StreetCode.GDSensorObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDSensorObjects1[0].getPointY("")) >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cena_32StreetCode.GDSensorObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDSensorObjects1[0].getPointY("")) + 16 <= (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getHeight()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDMapTestColissionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDInterativoObjects1Objects, true, runtimeScene, false);
}
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Tween").addObjectPositionTween2("walk", (gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getPointX("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(4))) * 16, (gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getPointY("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(5))) * 16, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), (gdjs.RuntimeObject.getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(2))), false);
}
}
}

}


};gdjs.Cena_32StreetCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(2)).setNumber(0.06);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift"));
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(2)).setNumber(0.12);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)).setNumber(-1);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)).setString("up");
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)).setString("down");
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)).setNumber(-1);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)).setString("left");
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)).setString("right");
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Cena_32StreetCode.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(4)) != 0 ) {
        isConditionTrue_1 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Cena_32StreetCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Cena_32StreetCode.GDPlayerObjects1_1final.indexOf(gdjs.Cena_32StreetCode.GDPlayerObjects2[j]) === -1 )
            gdjs.Cena_32StreetCode.GDPlayerObjects1_1final.push(gdjs.Cena_32StreetCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableNumber(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(5)) != 0 ) {
        isConditionTrue_1 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Cena_32StreetCode.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Cena_32StreetCode.GDPlayerObjects1_1final.indexOf(gdjs.Cena_32StreetCode.GDPlayerObjects2[j]) === -1 )
            gdjs.Cena_32StreetCode.GDPlayerObjects1_1final.push(gdjs.Cena_32StreetCode.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1_1final, gdjs.Cena_32StreetCode.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects1[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("")) + 8 + (gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getVariables()).getFromIndex(4))) * 16,(( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("")) + 16 + (gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getVariables()).getFromIndex(5))) * 16);
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32StreetCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Up");
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Up Idle");
}
}
}

}


};gdjs.Cena_32StreetCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Down");
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


};gdjs.Cena_32StreetCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Left");
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Left Idle");
}
}
}

}


};gdjs.Cena_32StreetCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getBehavior("Animation").setAnimationName("Right");
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Right Idle");
}
}
}

}


};gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSombraObjects1Objects = Hashtable.newFrom({"Sombra": gdjs.Cena_32StreetCode.GDSombraObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDLuzLanternaObjects1Objects = Hashtable.newFrom({"LuzLanterna": gdjs.Cena_32StreetCode.GDLuzLanternaObjects1});
gdjs.Cena_32StreetCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDLuzLanternaObjects1, gdjs.Cena_32StreetCode.GDLuzLanternaObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects2[i].setAngle(0);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDLuzLanternaObjects1, gdjs.Cena_32StreetCode.GDLuzLanternaObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects2[i].setAngle(90);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDLuzLanternaObjects1, gdjs.Cena_32StreetCode.GDLuzLanternaObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects2[i].setAngle(180);
}
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDLuzLanternaObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects1[i].setAngle(270);
}
}
}

}


};gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects = Hashtable.newFrom({"Sensor": gdjs.Cena_32StreetCode.GDSensorObjects1});
gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDInterativoObjects1Objects = Hashtable.newFrom({"Interativo": gdjs.Cena_32StreetCode.GDInterativoObjects1});
gdjs.Cena_32StreetCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects2, gdjs.Cena_32StreetCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(3), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects3[k] = gdjs.Cena_32StreetCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects3);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].setString("O bau esta vazio.");
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(3), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects2);
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDInterativoObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDInterativoObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(3)).setBoolean(true);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32StreetCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("ChaveDourada"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects3);
gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects2, gdjs.Cena_32StreetCode.GDInterativoObjects3);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDInterativoObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDInterativoObjects3[i].returnVariable(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(2)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].setString("Voce usou a Chave Dourada e destrancou a porta! Pressione interagir de novo para entrar.");
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects2);
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32StreetCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects2, gdjs.Cena_32StreetCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(2), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects3[k] = gdjs.Cena_32StreetCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].setString("A porta esta aberta! Entrando na casa...");
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(6))));
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(7))));
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(5), true);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(5))));
}
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(2), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList10(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32StreetCode.eventsList12 = function(runtimeScene) {

{

/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(16)) != "" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects3[k] = gdjs.Cena_32StreetCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDDialogTextObjects3 */
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].setString(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(15).getAsString() + " " + runtimeScene.getGame().getVariables().getFromIndex(11).getChild(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(16).getAsString()).getChild("Codigo").getAsString());
}
}
}

}


};gdjs.Cena_32StreetCode.eventsList13 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects2, gdjs.Cena_32StreetCode.GDInterativoObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(9).getChild(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(9).getAsString()).getChild("Resolvido").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects3);
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].getBehavior("Text").setText(((gdjs.Cena_32StreetCode.GDInterativoObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects3[0].getVariables()).getFromIndex(15).getAsString());
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].hide(false);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList12(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(9).getChild(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(9).getAsString()).getChild("Resolvido").getAsBoolean();
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Id").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(9).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Cena").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(10).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Layout").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(11).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoTipo").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(12).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoValor").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(13).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("MensagemSucesso").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(14).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Status").setString("jogando");
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Processado").setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Segredo").setString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(16).getAsString());
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Cena").getAsString());
}
}

}


};gdjs.Cena_32StreetCode.eventsList14 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects1, gdjs.Cena_32StreetCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "bau" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects1, gdjs.Cena_32StreetCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "porta" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects1, gdjs.Cena_32StreetCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "placa" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects2);
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects2 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDInterativoObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects2[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDInterativoObjects1, gdjs.Cena_32StreetCode.GDInterativoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects2[i].getVariables().getFromIndex(0)) == "puzzle" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects2[k] = gdjs.Cena_32StreetCode.GDInterativoObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects1[i].getVariables().getFromIndex(0)) == "debug" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects1[k] = gdjs.Cena_32StreetCode.GDInterativoObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(13).setString(((gdjs.Cena_32StreetCode.GDInterativoObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDInterativoObjects1[0].getVariables()).getFromIndex(17).getAsString());
}
}

}


};gdjs.Cena_32StreetCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointX("")) + 8,(( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointY("")));
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointX("")) + 8,(( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointY("")) + 32);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointX("")) - 8,(( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointY("")) + 16);
}
}
}

}


{

gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects2[k] = gdjs.Cena_32StreetCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects2);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects2[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointX("")) + 24,(( gdjs.Cena_32StreetCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects2[0].getPointY("")) + 16);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32StreetCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSensorObjects1Objects, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDInterativoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList14(runtimeScene);} //End of subevents
}

}


};gdjs.Cena_32StreetCode.eventsList16 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Segredo").getAsString() != "");
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDDialogTextObjects2, gdjs.Cena_32StreetCode.GDDialogTextObjects3);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects3[i].setString(runtimeScene.getGame().getVariables().getFromIndex(10).getChild("MensagemSucesso").getAsString() + " " + runtimeScene.getGame().getVariables().getFromIndex(11).getChild(runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Segredo").getAsString()).getChild("Codigo").getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoTipo").getAsString() == "item");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).getChild(runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoValor").getAsString()).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32StreetCode.GDInterativoObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoTipo").getAsString() == "destrancar");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDInterativoObjects3.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariableString(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(8)) == runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoValor").getAsString() ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDInterativoObjects3[k] = gdjs.Cena_32StreetCode.GDInterativoObjects3[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDInterativoObjects3 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDInterativoObjects3.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDInterativoObjects3[i].returnVariable(gdjs.Cena_32StreetCode.GDInterativoObjects3[i].getVariables().getFromIndex(2)).setBoolean(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoTipo").getAsString() == "cena");
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(5), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setString(runtimeScene.getGame().getVariables().getFromIndex(10).getChild("ResultadoValor").getAsString());
}
}

}


};gdjs.Cena_32StreetCode.eventsList17 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Status").getAsString() == "resolvido");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects2);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].setString(runtimeScene.getGame().getVariables().getFromIndex(10).getChild("MensagemSucesso").getAsString());
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects2[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList16(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Status").getAsString() == "cancelado");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].setString("Voce se afastou do desenho... ainda ha linhas ocultas aqui.");
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), true);
}
}

}


};gdjs.Cena_32StreetCode.eventsList18 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(5), true);
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Cena_32StreetCode.GDPlayerObjects1, gdjs.Cena_32StreetCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].setX(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2)) - 8);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(3)) - 16);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects2[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects2[i].getVariables().getFromIndex(3)).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(8)));
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(5), false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MapTest"), gdjs.Cena_32StreetCode.GDMapTestObjects1);
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("")) + 16, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("")) + 16, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getWidth()), (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getHeight()), "", 0);
}
}

}


};gdjs.Cena_32StreetCode.eventsList19 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getBehavior("Tween").hasFinished("walk") ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].setX(Math.round(((gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getPointX("")) + 8) / 16) * 16 - 8);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].setY(Math.round((gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getPointY("")) / 16) * 16);
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32StreetCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(4)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(5)).setNumber(0);
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "up" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "down" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableString(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(3)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
gdjs.Cena_32StreetCode.GDSombraObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDSombraObjects1Objects, (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("Pes")), (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("Pes")), "");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sombra"), gdjs.Cena_32StreetCode.GDSombraObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSombraObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSombraObjects1[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("Pes")),(( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("Pes")));
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSombraObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSombraObjects1[i].setZOrder((( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getZOrder()) - 1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Cena_32StreetCode.mapOfGDgdjs_9546Cena_959532StreetCode_9546GDLuzLanternaObjects1Objects, (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects1[i].getBehavior("Scale").setScale(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Lanterna").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LuzLanterna"), gdjs.Cena_32StreetCode.GDLuzLanternaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects1[i].setPosition((( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getCenterXInScene()),(( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getCenterYInScene()));
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList8(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Lanterna").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LuzLanterna"), gdjs.Cena_32StreetCode.GDLuzLanternaObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDLuzLanternaObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects1);
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].setWrappingWidth((( gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDDialogBoxObjects1[0].getWidth()) - 32);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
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
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "z");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "e");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].hide();
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariableBoolean(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDPlayerObjects1[k] = gdjs.Cena_32StreetCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "z");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "e");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Cena_32StreetCode.eventsList15(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)) != "";
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Cena_32StreetCode.GDFadeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), true);
}
{runtimeScene.getGame().getVariables().getFromIndex(8).setString((gdjs.RuntimeObject.getVariableString(((gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getVariables()).getFromIndex(3))));
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDFadeObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDFadeObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fadeOut", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.25, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Cena_32StreetCode.GDFadeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cena_32StreetCode.GDFadeObjects1.length;i<l;++i) {
    if ( gdjs.Cena_32StreetCode.GDFadeObjects1[i].getBehavior("Tween").hasFinished("fadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.Cena_32StreetCode.GDFadeObjects1[k] = gdjs.Cena_32StreetCode.GDFadeObjects1[i];
        ++k;
    }
}
gdjs.Cena_32StreetCode.GDFadeObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)), false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Processado").getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Status").getAsString() != "jogando");
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(10).getChild("Processado").setBoolean(true);
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList17(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DialogBox"), gdjs.Cena_32StreetCode.GDDialogBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("DialogText"), gdjs.Cena_32StreetCode.GDDialogTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Cena_32StreetCode.GDFadeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Interativo"), gdjs.Cena_32StreetCode.GDInterativoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sensor"), gdjs.Cena_32StreetCode.GDSensorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Transicao"), gdjs.Cena_32StreetCode.GDTransicaoObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDSensorObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDSensorObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDInterativoObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDInterativoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDTransicaoObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDTransicaoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogBoxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDDialogTextObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDDialogTextObjects1[i].hide();
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0), false);
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(4), false);
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("");
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDPlayerObjects1[i].returnVariable(gdjs.Cena_32StreetCode.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.Cena_32StreetCode.GDFadeObjects1.length ;i < len;++i) {
    gdjs.Cena_32StreetCode.GDFadeObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.25, false);
}
}

{ //Subevents
gdjs.Cena_32StreetCode.eventsList18(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MapTest"), gdjs.Cena_32StreetCode.GDMapTestObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Cena_32StreetCode.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointX("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), (( gdjs.Cena_32StreetCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDPlayerObjects1[0].getPointY("")) + 16, 6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)), "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getWidth()), (( gdjs.Cena_32StreetCode.GDMapTestObjects1.length === 0 ) ? 0 :gdjs.Cena_32StreetCode.GDMapTestObjects1[0].getHeight()), "", 0);
}
}

}


};

gdjs.Cena_32StreetCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32StreetCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects1.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects2.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects3.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects4.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects1.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects2.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects3.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects4.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects1.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects2.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects3.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects4.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects2.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects3.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects4.length = 0;

gdjs.Cena_32StreetCode.eventsList19(runtimeScene);
gdjs.Cena_32StreetCode.GDMapTestObjects1.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects2.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects3.length = 0;
gdjs.Cena_32StreetCode.GDMapTestObjects4.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects1.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects2.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects3.length = 0;
gdjs.Cena_32StreetCode.GDMapTestColissionObjects4.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects1.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects2.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects3.length = 0;
gdjs.Cena_32StreetCode.GDPlayerObjects4.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects1.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects2.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects3.length = 0;
gdjs.Cena_32StreetCode.GDObstacleObjects4.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects1.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects2.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects3.length = 0;
gdjs.Cena_32StreetCode.GDSensorObjects4.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects1.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects2.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects3.length = 0;
gdjs.Cena_32StreetCode.GDInterativoObjects4.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects1.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects2.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects3.length = 0;
gdjs.Cena_32StreetCode.GDDialogBoxObjects4.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects1.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects2.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects3.length = 0;
gdjs.Cena_32StreetCode.GDDialogTextObjects4.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects1.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects2.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects3.length = 0;
gdjs.Cena_32StreetCode.GDTransicaoObjects4.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects1.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects2.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects3.length = 0;
gdjs.Cena_32StreetCode.GDFadeObjects4.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects1.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects2.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects3.length = 0;
gdjs.Cena_32StreetCode.GDSombraObjects4.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects1.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects2.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects3.length = 0;
gdjs.Cena_32StreetCode.GDLuzLanternaObjects4.length = 0;


return;

}

gdjs['Cena_32StreetCode'] = gdjs.Cena_32StreetCode;
