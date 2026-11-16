gdjs.Combate_32CameraCode = {};
gdjs.Combate_32CameraCode.localVariables = [];
gdjs.Combate_32CameraCode.idToCallbackMap = new Map();
gdjs.Combate_32CameraCode.forEachIndex3 = 0;

gdjs.Combate_32CameraCode.forEachObjects3 = [];

gdjs.Combate_32CameraCode.forEachTemporary3 = null;

gdjs.Combate_32CameraCode.forEachTotalCount3 = 0;

gdjs.Combate_32CameraCode.GDFundoPainelObjects1= [];
gdjs.Combate_32CameraCode.GDFundoPainelObjects2= [];
gdjs.Combate_32CameraCode.GDFundoPainelObjects3= [];
gdjs.Combate_32CameraCode.GDFundoPainelObjects4= [];
gdjs.Combate_32CameraCode.GDFundoPainelObjects5= [];
gdjs.Combate_32CameraCode.GDFundoPainelObjects6= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects1= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects2= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects3= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects4= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects5= [];
gdjs.Combate_32CameraCode.GDSalaCameraObjects6= [];
gdjs.Combate_32CameraCode.GDFioObjects1= [];
gdjs.Combate_32CameraCode.GDFioObjects2= [];
gdjs.Combate_32CameraCode.GDFioObjects3= [];
gdjs.Combate_32CameraCode.GDFioObjects4= [];
gdjs.Combate_32CameraCode.GDFioObjects5= [];
gdjs.Combate_32CameraCode.GDFioObjects6= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects1= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects2= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects3= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects4= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects5= [];
gdjs.Combate_32CameraCode.GDCursorFioObjects6= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects1= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects2= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects3= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects4= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects5= [];
gdjs.Combate_32CameraCode.GDEsconderijoObjects6= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects1= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects2= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects3= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects4= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects5= [];
gdjs.Combate_32CameraCode.GDCamilaIconeObjects6= [];
gdjs.Combate_32CameraCode.GDFocoObjects1= [];
gdjs.Combate_32CameraCode.GDFocoObjects2= [];
gdjs.Combate_32CameraCode.GDFocoObjects3= [];
gdjs.Combate_32CameraCode.GDFocoObjects4= [];
gdjs.Combate_32CameraCode.GDFocoObjects5= [];
gdjs.Combate_32CameraCode.GDFocoObjects6= [];
gdjs.Combate_32CameraCode.GDLenteObjects1= [];
gdjs.Combate_32CameraCode.GDLenteObjects2= [];
gdjs.Combate_32CameraCode.GDLenteObjects3= [];
gdjs.Combate_32CameraCode.GDLenteObjects4= [];
gdjs.Combate_32CameraCode.GDLenteObjects5= [];
gdjs.Combate_32CameraCode.GDLenteObjects6= [];
gdjs.Combate_32CameraCode.GDFeixeObjects1= [];
gdjs.Combate_32CameraCode.GDFeixeObjects2= [];
gdjs.Combate_32CameraCode.GDFeixeObjects3= [];
gdjs.Combate_32CameraCode.GDFeixeObjects4= [];
gdjs.Combate_32CameraCode.GDFeixeObjects5= [];
gdjs.Combate_32CameraCode.GDFeixeObjects6= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects1= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects2= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects3= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects4= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects5= [];
gdjs.Combate_32CameraCode.GDBarraOfuscObjects6= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects1= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects2= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects3= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects4= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects5= [];
gdjs.Combate_32CameraCode.GDBarraAvancoObjects6= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects3= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects4= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects5= [];
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects6= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects3= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects4= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects5= [];
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects6= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects1= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects2= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects3= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects4= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects5= [];
gdjs.Combate_32CameraCode.GDTextoTituloObjects6= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects1= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects2= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects3= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects4= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects5= [];
gdjs.Combate_32CameraCode.GDTextoStatusObjects6= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects1= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects2= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects3= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects4= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects5= [];
gdjs.Combate_32CameraCode.GDTextoAjudaObjects6= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects1= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects2= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects3= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects4= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects5= [];
gdjs.Combate_32CameraCode.GDTextoOrdemObjects6= [];
gdjs.Combate_32CameraCode.GDPlayerObjects1= [];
gdjs.Combate_32CameraCode.GDPlayerObjects2= [];
gdjs.Combate_32CameraCode.GDPlayerObjects3= [];
gdjs.Combate_32CameraCode.GDPlayerObjects4= [];
gdjs.Combate_32CameraCode.GDPlayerObjects5= [];
gdjs.Combate_32CameraCode.GDPlayerObjects6= [];
gdjs.Combate_32CameraCode.GDObstacleObjects1= [];
gdjs.Combate_32CameraCode.GDObstacleObjects2= [];
gdjs.Combate_32CameraCode.GDObstacleObjects3= [];
gdjs.Combate_32CameraCode.GDObstacleObjects4= [];
gdjs.Combate_32CameraCode.GDObstacleObjects5= [];
gdjs.Combate_32CameraCode.GDObstacleObjects6= [];
gdjs.Combate_32CameraCode.GDSensorObjects1= [];
gdjs.Combate_32CameraCode.GDSensorObjects2= [];
gdjs.Combate_32CameraCode.GDSensorObjects3= [];
gdjs.Combate_32CameraCode.GDSensorObjects4= [];
gdjs.Combate_32CameraCode.GDSensorObjects5= [];
gdjs.Combate_32CameraCode.GDSensorObjects6= [];
gdjs.Combate_32CameraCode.GDInterativoObjects1= [];
gdjs.Combate_32CameraCode.GDInterativoObjects2= [];
gdjs.Combate_32CameraCode.GDInterativoObjects3= [];
gdjs.Combate_32CameraCode.GDInterativoObjects4= [];
gdjs.Combate_32CameraCode.GDInterativoObjects5= [];
gdjs.Combate_32CameraCode.GDInterativoObjects6= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects1= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects2= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects3= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects4= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects5= [];
gdjs.Combate_32CameraCode.GDDialogBoxObjects6= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects1= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects2= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects3= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects4= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects5= [];
gdjs.Combate_32CameraCode.GDDialogTextObjects6= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects1= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects2= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects3= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects4= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects5= [];
gdjs.Combate_32CameraCode.GDTransicaoObjects6= [];
gdjs.Combate_32CameraCode.GDFadeObjects1= [];
gdjs.Combate_32CameraCode.GDFadeObjects2= [];
gdjs.Combate_32CameraCode.GDFadeObjects3= [];
gdjs.Combate_32CameraCode.GDFadeObjects4= [];
gdjs.Combate_32CameraCode.GDFadeObjects5= [];
gdjs.Combate_32CameraCode.GDFadeObjects6= [];
gdjs.Combate_32CameraCode.GDSombraObjects1= [];
gdjs.Combate_32CameraCode.GDSombraObjects2= [];
gdjs.Combate_32CameraCode.GDSombraObjects3= [];
gdjs.Combate_32CameraCode.GDSombraObjects4= [];
gdjs.Combate_32CameraCode.GDSombraObjects5= [];
gdjs.Combate_32CameraCode.GDSombraObjects6= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects1= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects2= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects3= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects4= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects5= [];
gdjs.Combate_32CameraCode.GDLuzLanternaObjects6= [];
gdjs.Combate_32CameraCode.GDVigiaObjects1= [];
gdjs.Combate_32CameraCode.GDVigiaObjects2= [];
gdjs.Combate_32CameraCode.GDVigiaObjects3= [];
gdjs.Combate_32CameraCode.GDVigiaObjects4= [];
gdjs.Combate_32CameraCode.GDVigiaObjects5= [];
gdjs.Combate_32CameraCode.GDVigiaObjects6= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects1= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects2= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects3= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects4= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects5= [];
gdjs.Combate_32CameraCode.GDPontoRotaObjects6= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects1= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects2= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects3= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects4= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects5= [];
gdjs.Combate_32CameraCode.GDLuzVigiaObjects6= [];
gdjs.Combate_32CameraCode.GDCameraObjects1= [];
gdjs.Combate_32CameraCode.GDCameraObjects2= [];
gdjs.Combate_32CameraCode.GDCameraObjects3= [];
gdjs.Combate_32CameraCode.GDCameraObjects4= [];
gdjs.Combate_32CameraCode.GDCameraObjects5= [];
gdjs.Combate_32CameraCode.GDCameraObjects6= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects1= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects2= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects3= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects4= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects5= [];
gdjs.Combate_32CameraCode.GDLuzCameraObjects6= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects1= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects2= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects3= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects4= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects5= [];
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects6= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects1= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects2= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects3= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects4= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects5= [];
gdjs.Combate_32CameraCode.GDHudDesenhoObjects6= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects1= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects2= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects3= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects4= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects5= [];
gdjs.Combate_32CameraCode.GDHudIconeObjects6= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects1= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects2= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects3= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects4= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects5= [];
gdjs.Combate_32CameraCode.GDHudTextoObjects6= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects1= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects2= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects3= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects4= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects5= [];
gdjs.Combate_32CameraCode.GDHudTextoPObjects6= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects1= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects2= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects3= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects4= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects5= [];
gdjs.Combate_32CameraCode.GDMiniMapaObjects6= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects1= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects2= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects3= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects4= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects5= [];
gdjs.Combate_32CameraCode.GDMiniMarcaObjects6= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects1= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects2= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects3= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects4= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects5= [];
gdjs.Combate_32CameraCode.GDMiniTextoObjects6= [];


gdjs.Combate_32CameraCode.eventsList0 = function(runtimeScene) {

};gdjs.Combate_32CameraCode.eventsList1 = function(runtimeScene) {

{


const repeatCount4 = 6;
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber())).setNumber(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(35).getChild("c" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber())).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(8).add(1);
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList2 = function(runtimeScene) {

};gdjs.Combate_32CameraCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(37).concatenateString(" > ");
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(37).concatenateString(runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber())).getAsNumber())).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(8).add(1);
}
}

}


};gdjs.Combate_32CameraCode.eventsList4 = function(runtimeScene) {

{


const repeatCount4 = runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber();
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.Combate_32CameraCode.eventsList3(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Combate_32CameraCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFioObjects3, gdjs.Combate_32CameraCode.GDFioObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((gdjs.RuntimeObject.getVariableNumber(((gdjs.Combate_32CameraCode.GDFioObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Combate_32CameraCode.GDFioObjects4[0].getVariables()).getFromIndex(0))) >= runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (isConditionTrue_0) {
/* Reuse gdjs.Combate_32CameraCode.GDFioObjects4 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].hide();
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(7);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(999);
}
{runtimeScene.getScene().getVariables().getFromIndex(39).setNumber(1.3);
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(18);
}
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(12);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(8.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(39).setNumber(2.0);
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(22);
}
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(15);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(2.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(39).setNumber(2.8);
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(25);
}
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(18);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0);
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


const repeatCount4 = 30;
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(gdjs.randomInRange(0, runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() - 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(gdjs.randomInRange(0, runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() - 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber())).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber())).setNumber(runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber())).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber())).setNumber(runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(37).setString("Ordem: ");
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0);
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

/* Reuse gdjs.Combate_32CameraCode.GDFioObjects2 */

for (gdjs.Combate_32CameraCode.forEachIndex3 = 0;gdjs.Combate_32CameraCode.forEachIndex3 < gdjs.Combate_32CameraCode.GDFioObjects2.length;++gdjs.Combate_32CameraCode.forEachIndex3) {
gdjs.Combate_32CameraCode.GDFioObjects3.length = 0;


gdjs.Combate_32CameraCode.forEachTemporary3 = gdjs.Combate_32CameraCode.GDFioObjects2[gdjs.Combate_32CameraCode.forEachIndex3];
gdjs.Combate_32CameraCode.GDFioObjects3.push(gdjs.Combate_32CameraCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects3.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects3[i].setX(320 - runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() * 30 + (gdjs.RuntimeObject.getVariableNumber(gdjs.Combate_32CameraCode.GDFioObjects3[i].getVariables().getFromIndex(0))) * 60 + 30);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects3.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects3[i].getBehavior("Animation").setAnimationIndex((gdjs.RuntimeObject.getVariableNumber(gdjs.Combate_32CameraCode.GDFioObjects3[i].getVariables().getFromIndex(0))));
}
}

{ //Subevents: 
gdjs.Combate_32CameraCode.eventsList5(runtimeScene);} //Subevents end.
}
}

}


};gdjs.Combate_32CameraCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(44);
}
{runtimeScene.getScene().getVariables().getFromIndex(18).setNumber(0.9);
}
{runtimeScene.getScene().getVariables().getFromIndex(20).setNumber(13);
}
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(80);
}
{runtimeScene.getScene().getVariables().getFromIndex(53).setNumber(40);
}
{runtimeScene.getScene().getVariables().getFromIndex(55).setNumber(80);
}
{runtimeScene.getScene().getVariables().getFromIndex(67).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(50);
}
{runtimeScene.getScene().getVariables().getFromIndex(18).setNumber(1.1);
}
{runtimeScene.getScene().getVariables().getFromIndex(20).setNumber(15);
}
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(110);
}
{runtimeScene.getScene().getVariables().getFromIndex(53).setNumber(55);
}
{runtimeScene.getScene().getVariables().getFromIndex(55).setNumber(100);
}
{runtimeScene.getScene().getVariables().getFromIndex(67).setNumber(8);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(54);
}
{runtimeScene.getScene().getVariables().getFromIndex(18).setNumber(1.2);
}
{runtimeScene.getScene().getVariables().getFromIndex(20).setNumber(16);
}
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(130);
}
{runtimeScene.getScene().getVariables().getFromIndex(53).setNumber(65);
}
{runtimeScene.getScene().getVariables().getFromIndex(55).setNumber(115);
}
{runtimeScene.getScene().getVariables().getFromIndex(67).setNumber(7);
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Combate_32CameraCode.GDFocoObjects2 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFocoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFocoObjects2[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFocoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFocoObjects2[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() / 48);
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(29).setNumber(36);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).setNumber(1.6);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(4.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(64).setNumber(3.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(65).setNumber(40);
}
{runtimeScene.getScene().getVariables().getFromIndex(66).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(29).setNumber(34);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).setNumber(1.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(64).setNumber(3.8);
}
{runtimeScene.getScene().getVariables().getFromIndex(65).setNumber(40);
}
{runtimeScene.getScene().getVariables().getFromIndex(66).setNumber(11);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(29).setNumber(32);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).setNumber(1.4);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(5.2);
}
{runtimeScene.getScene().getVariables().getFromIndex(64).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(65).setNumber(40);
}
{runtimeScene.getScene().getVariables().getFromIndex(66).setNumber(12);
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Combate_32CameraCode.GDFeixeObjects1 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFeixeObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFeixeObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFeixeObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFeixeObjects1[i].getBehavior("Scale").setScale(runtimeScene.getScene().getVariables().getFromIndex(29).getAsNumber() / 40);
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.randomInRange(1, 3));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Combate_32CameraCode.GDBarraAvancoObjects1, gdjs.Combate_32CameraCode.GDBarraAvancoObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDCursorFioObjects1, gdjs.Combate_32CameraCode.GDCursorFioObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFioObjects1, gdjs.Combate_32CameraCode.GDFioObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1, gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2);

gdjs.copyArray(runtimeScene.getObjects("TextoAjuda"), gdjs.Combate_32CameraCode.GDTextoAjudaObjects2);
gdjs.copyArray(gdjs.Combate_32CameraCode.GDTextoOrdemObjects1, gdjs.Combate_32CameraCode.GDTextoOrdemObjects2);

gdjs.copyArray(runtimeScene.getObjects("TextoTitulo"), gdjs.Combate_32CameraCode.GDTextoTituloObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCursorFioObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCursorFioObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoOrdemObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoOrdemObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2[i].getBehavior("Text").setText("Alarme");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(0);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoTituloObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoTituloObjects2[i].getBehavior("Text").setText("CAMERA ATIVADA!  Corte os fios na ordem certa");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects2[i].getBehavior("Text").setText("[A/D] escolhe o fio  |  [ESPACO] corta  -  fio errado acelera o alarme");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(38).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(40).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(41).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(43).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(0);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects2[i].getBehavior("Text").setText("[A/D] escolhe  |  [ESPACO] corta  -  NAO corte o fio com o pulso eletrico (choque!)");
}
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList6(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Combate_32CameraCode.GDBarraAvancoObjects1, gdjs.Combate_32CameraCode.GDBarraAvancoObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDBarraOfuscObjects1, gdjs.Combate_32CameraCode.GDBarraOfuscObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDCamilaIconeObjects1, gdjs.Combate_32CameraCode.GDCamilaIconeObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDEsconderijoObjects1, gdjs.Combate_32CameraCode.GDEsconderijoObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFocoObjects1, gdjs.Combate_32CameraCode.GDFocoObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1, gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1, gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2);

gdjs.copyArray(gdjs.Combate_32CameraCode.GDSalaCameraObjects1, gdjs.Combate_32CameraCode.GDSalaCameraObjects2);

gdjs.copyArray(runtimeScene.getObjects("TextoAjuda"), gdjs.Combate_32CameraCode.GDTextoAjudaObjects2);
gdjs.copyArray(runtimeScene.getObjects("TextoTitulo"), gdjs.Combate_32CameraCode.GDTextoTituloObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDSalaCameraObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDSalaCameraObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDEsconderijoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDEsconderijoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCamilaIconeObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFocoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFocoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraOfuscObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraOfuscObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2[i].getBehavior("Text").setText("Tempo escondida");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2[i].getBehavior("Text").setText("Visto");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(320);
}
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(280);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoTituloObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoTituloObjects2[i].getBehavior("Text").setText("A CAMERA TE PROCURA!  Fuja do foco");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects2[i].getBehavior("Text").setText("[WASD/setas] mova a Camila  -  dentro das caixas o foco nao te ve");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(69).setNumber(gdjs.randomFloatInRange(0, 6.28));
}
{runtimeScene.getScene().getVariables().getFromIndex(70).setNumber(gdjs.randomFloatInRange(0, 6.28));
}
{runtimeScene.getScene().getVariables().getFromIndex(71).setNumber(gdjs.randomFloatInRange(0, 6.28));
}
{runtimeScene.getScene().getVariables().getFromIndex(49).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(100);
}
{runtimeScene.getScene().getVariables().getFromIndex(54).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(56).setNumber(0);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects2[i].getBehavior("Text").setText("[WASD] mova  -  perto de voce o foco te persegue; nas caixas voce some, mas o folego acaba");
}
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Combate_32CameraCode.GDBarraAvancoObjects1 */
/* Reuse gdjs.Combate_32CameraCode.GDBarraOfuscObjects1 */
/* Reuse gdjs.Combate_32CameraCode.GDFeixeObjects1 */
/* Reuse gdjs.Combate_32CameraCode.GDLenteObjects1 */
/* Reuse gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1 */
/* Reuse gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1 */
gdjs.copyArray(runtimeScene.getObjects("TextoAjuda"), gdjs.Combate_32CameraCode.GDTextoAjudaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoTitulo"), gdjs.Combate_32CameraCode.GDTextoTituloObjects1);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDLenteObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDLenteObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFeixeObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFeixeObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraOfuscObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraOfuscObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1[i].getBehavior("Text").setText("Ofuscar");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1[i].getBehavior("Text").setText("Alarme");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(30).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(27).setNumber(0);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoTituloObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoTituloObjects1[i].getBehavior("Text").setText("A CAMERA TE FILMOU!  Ofusque a lente antes do alarme");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects1[i].getBehavior("Text").setText("[WASD / setas / mouse] mantenha a luz na lente; ela se mexe aos trancos");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(57).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(58).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(61).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(62).setNumber(gdjs.randomFloatInRange(2.5, 4));
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(320);
}
{runtimeScene.getScene().getVariables().getFromIndex(32).setNumber(240);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoAjudaObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoAjudaObjects1[i].getBehavior("Text").setText("[WASD/mouse] o feixe tem embalo  -  quando o obturador fecha, a luz nao conta");
}
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList8(runtimeScene);} //End of subevents
}

}


};gdjs.Combate_32CameraCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.randomInRange(0, 1) == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(40).setNumber(-(runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber()));
}
}

}


};gdjs.Combate_32CameraCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFioObjects3, gdjs.Combate_32CameraCode.GDFioObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((gdjs.RuntimeObject.getVariableNumber(((gdjs.Combate_32CameraCode.GDFioObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Combate_32CameraCode.GDFioObjects4[0].getVariables()).getFromIndex(0))) == runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(35).getChild("c" + gdjs.evtTools.common.toString((gdjs.RuntimeObject.getVariableNumber(((gdjs.Combate_32CameraCode.GDFioObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Combate_32CameraCode.GDFioObjects4[0].getVariables()).getFromIndex(0))))).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Combate_32CameraCode.GDFioObjects4 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].setColor("255;255;140");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].setY(100 + Math.sin(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * 60) * 2);
}
}
}

}


{

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFioObjects3, gdjs.Combate_32CameraCode.GDFioObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((gdjs.RuntimeObject.getVariableNumber(((gdjs.Combate_32CameraCode.GDFioObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Combate_32CameraCode.GDFioObjects4[0].getVariables()).getFromIndex(0))) != runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber());
}
if (isConditionTrue_0) {
/* Reuse gdjs.Combate_32CameraCode.GDFioObjects4 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].setColor("150;150;150");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].setY(100);
}
}
}

}


{

gdjs.copyArray(gdjs.Combate_32CameraCode.GDFioObjects3, gdjs.Combate_32CameraCode.GDFioObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(35).getChild("c" + gdjs.evtTools.common.toString((gdjs.RuntimeObject.getVariableNumber(((gdjs.Combate_32CameraCode.GDFioObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.Combate_32CameraCode.GDFioObjects4[0].getVariables()).getFromIndex(0))))).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Combate_32CameraCode.GDFioObjects4 */
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].getBehavior("Animation").setAnimationIndex((gdjs.RuntimeObject.getVariableNumber(gdjs.Combate_32CameraCode.GDFioObjects4[i].getVariables().getFromIndex(0))) + 6);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects4.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects4[i].setColor("120;120;120");
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


};gdjs.Combate_32CameraCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects3);
{runtimeScene.getScene().getVariables().getFromIndex(3).add(runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(43).setNumber(0.7);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects3.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects3[i].getBehavior("Text").setText("CHOQUE! O fio estava energizado...");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber())).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects3);
{runtimeScene.getScene().getVariables().getFromIndex(35).getChild("c" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber())).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects3.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects3[i].getBehavior("Text").setText("Corte limpo!");
}
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList12(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() != runtimeScene.getScene().getVariables().getFromIndex(34).getChild("o" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber())).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(3).add(runtimeScene.getScene().getVariables().getFromIndex(45).getAsNumber());
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("Fio errado! O alarme acelera...");
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "a");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() - 1 + runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "d");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() + 1, runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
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
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(35).getChild("c" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber())).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Combate_32CameraCode.eventsList13(runtimeScene);} //End of subevents
}

}


};gdjs.Combate_32CameraCode.eventsList15 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(41).setNumber(gdjs.randomFloatInRange(1.2, 3));
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fio"), gdjs.Combate_32CameraCode.GDFioObjects2);

for (gdjs.Combate_32CameraCode.forEachIndex3 = 0;gdjs.Combate_32CameraCode.forEachIndex3 < gdjs.Combate_32CameraCode.GDFioObjects2.length;++gdjs.Combate_32CameraCode.forEachIndex3) {
gdjs.Combate_32CameraCode.GDFioObjects3.length = 0;


gdjs.Combate_32CameraCode.forEachTemporary3 = gdjs.Combate_32CameraCode.GDFioObjects2[gdjs.Combate_32CameraCode.forEachIndex3];
gdjs.Combate_32CameraCode.GDFioObjects3.push(gdjs.Combate_32CameraCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.Combate_32CameraCode.eventsList11(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoOrdem"), gdjs.Combate_32CameraCode.GDTextoOrdemObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoOrdemObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoOrdemObjects2[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(37).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoOrdem"), gdjs.Combate_32CameraCode.GDTextoOrdemObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoOrdemObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoOrdemObjects2[i].getBehavior("Text").setText("Ordem: ??? (lembre!)   Proximo: fio " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() + 1) + " de " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() <= 0);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Combate_32CameraCode.eventsList14(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Combate_32CameraCode.GDCursorFioObjects1, gdjs.Combate_32CameraCode.GDCursorFioObjects2);

{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCursorFioObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCursorFioObjects2[i].getBehavior("Opacity").setOpacity(90);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Combate_32CameraCode.GDCursorFioObjects1, gdjs.Combate_32CameraCode.GDCursorFioObjects2);

{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCursorFioObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCursorFioObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BarraAvanco"), gdjs.Combate_32CameraCode.GDBarraAvancoObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects2[i].getBehavior("Animation").setAnimationIndex(Math.floor(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), 0, 100) / 10));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("venceu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("A luz vermelha da camera se apaga. Desligada!");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() >= 100);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("perdeu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects1[i].getBehavior("Text").setText("O alarme dispara!");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


};gdjs.Combate_32CameraCode.eventsList16 = function(runtimeScene) {

};gdjs.Combate_32CameraCode.eventsList17 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Esconderijo"), gdjs.Combate_32CameraCode.GDEsconderijoObjects2);

for (gdjs.Combate_32CameraCode.forEachIndex3 = 0;gdjs.Combate_32CameraCode.forEachIndex3 < gdjs.Combate_32CameraCode.GDEsconderijoObjects2.length;++gdjs.Combate_32CameraCode.forEachIndex3) {
gdjs.Combate_32CameraCode.GDEsconderijoObjects3.length = 0;


gdjs.Combate_32CameraCode.forEachTemporary3 = gdjs.Combate_32CameraCode.GDEsconderijoObjects2[gdjs.Combate_32CameraCode.forEachIndex3];
gdjs.Combate_32CameraCode.GDEsconderijoObjects3.push(gdjs.Combate_32CameraCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.Combate_32CameraCode.GDEsconderijoObjects3.length === 0 ) ? 0 :gdjs.Combate_32CameraCode.GDEsconderijoObjects3[0].getPointX("")) - runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber()) < 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.Combate_32CameraCode.GDEsconderijoObjects3.length === 0 ) ? 0 :gdjs.Combate_32CameraCode.GDEsconderijoObjects3[0].getPointY("")) - runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber()) < 18);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(21).setNumber(1);
}
}
}

}


};gdjs.Combate_32CameraCode.eventsList18 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).add(110 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).sub(110 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).add(110 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).sub(110 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("CamilaIcone"), gdjs.Combate_32CameraCode.GDCamilaIconeObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber(), 44, 596));
}
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber(), 54, 296));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCamilaIconeObjects2[i].setPosition(runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(54).getAsNumber() == 0);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Combate_32CameraCode.eventsList17(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("CamilaIcone"), gdjs.Combate_32CameraCode.GDCamilaIconeObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(52).sub(runtimeScene.getScene().getVariables().getFromIndex(53).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCamilaIconeObjects2[i].getBehavior("Opacity").setOpacity(110);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("CamilaIcone"), gdjs.Combate_32CameraCode.GDCamilaIconeObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(Math.min(100, runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() + 18 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCamilaIconeObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(54).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(54).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() >= 40);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(54).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(49).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(Math.sqrt((runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) + (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber())));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() < 170);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() > 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(49).add((runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) / runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(50).add((runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber()) / runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() >= 170);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 1);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(49).setNumber(runtimeScene.getScene().getVariables().getFromIndex(49).getAsNumber() * (1 - Math.min(1, 0.6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() * (1 - Math.min(1, 0.6 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Foco"), gdjs.Combate_32CameraCode.GDFocoObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(49).getAsNumber(), 40, 600));
}
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber(), 50, 300));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFocoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFocoObjects2[i].setPosition(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(Math.sqrt((runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) + (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber())));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).add(runtimeScene.getScene().getVariables().getFromIndex(55).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(68).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() < runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() * 0.5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).add(runtimeScene.getScene().getVariables().getFromIndex(55).getAsNumber() * 0.7 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(68).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() == 1);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(67).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BarraAvanco"), gdjs.Combate_32CameraCode.GDBarraAvancoObjects2);
gdjs.copyArray(runtimeScene.getObjects("BarraOfusc"), gdjs.Combate_32CameraCode.GDBarraOfuscObjects2);
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraOfuscObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraOfuscObjects2[i].getBehavior("Animation").setAnimationIndex(Math.floor(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber() * 100, 0, 100) / 10));
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects2[i].getBehavior("Animation").setAnimationIndex(Math.floor(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber(), 0, 100) / 10));
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("Aguente mais " + gdjs.evtTools.common.toString(Math.max(0, Math.ceil(runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber()))) + " s     Folego: " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber())) + "%");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(54).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("Sem folego! Saia da caixa e respire...  (" + gdjs.evtTools.common.toString(Math.round(runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber())) + "%)");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() < 100);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("venceu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("A camera perde o rastro... e entra em modo de economia. Desligada!");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() >= 100);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("perdeu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects1[i].getBehavior("Text").setText("A camera te identificou! Alarme!");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


};gdjs.Combate_32CameraCode.eventsList19 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(27).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(27).setNumber(runtimeScene.getScene().getVariables().getFromIndex(28).getAsNumber() * gdjs.randomFloatInRange(0.7, 1.3));
}
{runtimeScene.getScene().getVariables().getFromIndex(25).setNumber(gdjs.randomInRange(90, 550));
}
{runtimeScene.getScene().getVariables().getFromIndex(26).setNumber(gdjs.randomInRange(80, 270));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Lente"), gdjs.Combate_32CameraCode.GDLenteObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(23).setNumber(gdjs.evtTools.common.lerp(runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(25).getAsNumber() + Math.sin(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * 3.1) * 18, Math.min(1, runtimeScene.getScene().getVariables().getFromIndex(64).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(63).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
{runtimeScene.getScene().getVariables().getFromIndex(24).setNumber(gdjs.evtTools.common.lerp(runtimeScene.getScene().getVariables().getFromIndex(24).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(26).getAsNumber() + Math.cos(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * 2.3) * 12, Math.min(1, runtimeScene.getScene().getVariables().getFromIndex(64).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(63).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDLenteObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDLenteObjects2[i].setPosition(runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(24).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(62).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(61).setNumber(0.8);
}
{runtimeScene.getScene().getVariables().getFromIndex(62).setNumber(gdjs.randomFloatInRange(2.5, 4.5));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Lente"), gdjs.Combate_32CameraCode.GDLenteObjects2);
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(61).setNumber(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() - gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDLenteObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDLenteObjects2[i].setColor("90;90;110");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("Obturador fechado!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Lente"), gdjs.Combate_32CameraCode.GDLenteObjects2);
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDLenteObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDLenteObjects2[i].setColor("255;255;255");
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(59).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(59).sub(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(60).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(60).sub(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(59).setNumber(gdjs.evtTools.common.clamp((gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) - runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber()) / 40, -1, 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(60).setNumber(gdjs.evtTools.common.clamp((gdjs.evtTools.input.getCursorY(runtimeScene, "", 0) - runtimeScene.getScene().getVariables().getFromIndex(32).getAsNumber()) / 40, -1, 1));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Feixe"), gdjs.Combate_32CameraCode.GDFeixeObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(57).setNumber(gdjs.evtTools.common.clamp((runtimeScene.getScene().getVariables().getFromIndex(57).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(59).getAsNumber() * 1600 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)) * (1 - Math.min(1, 5 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))), -340, 340));
}
{runtimeScene.getScene().getVariables().getFromIndex(58).setNumber(gdjs.evtTools.common.clamp((runtimeScene.getScene().getVariables().getFromIndex(58).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(60).getAsNumber() * 1600 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)) * (1 - Math.min(1, 5 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))), -340, 340));
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(57).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene), 20, 620));
}
{runtimeScene.getScene().getVariables().getFromIndex(32).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(32).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(58).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene), 40, 300));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFeixeObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFeixeObjects2[i].setPosition(runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(32).getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(Math.sqrt((runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber()) + (runtimeScene.getScene().getVariables().getFromIndex(32).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(24).getAsNumber()) * (runtimeScene.getScene().getVariables().getFromIndex(32).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(24).getAsNumber())));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() <= runtimeScene.getScene().getVariables().getFromIndex(29).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(30).add(runtimeScene.getScene().getVariables().getFromIndex(65).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(29).getAsNumber());
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(61).getAsNumber() > 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(30).sub(runtimeScene.getScene().getVariables().getFromIndex(66).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BarraAvanco"), gdjs.Combate_32CameraCode.GDBarraAvancoObjects2);
gdjs.copyArray(runtimeScene.getObjects("BarraOfusc"), gdjs.Combate_32CameraCode.GDBarraOfuscObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(30).setNumber(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(30).getAsNumber(), 0, 100));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraOfuscObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraOfuscObjects2[i].getBehavior("Animation").setAnimationIndex(Math.floor(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(30).getAsNumber(), 0, 100) / 10));
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects2[i].getBehavior("Animation").setAnimationIndex(Math.floor(gdjs.evtTools.common.clamp(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), 0, 100) / 10));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(30).getAsNumber() >= 100);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("venceu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects2[i].getBehavior("Text").setText("A lente queimou com a luz forte! Camera desligada.");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() >= 100);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(30).getAsNumber() < 100);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("perdeu");
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects1[i].getBehavior("Text").setText("A camera terminou de te gravar... Alarme!");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fim");
}
}

}


};gdjs.Combate_32CameraCode.eventsList20 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.pauseMusicOnChannel(runtimeScene, 0);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Trilhas/Trilha-combate.wav", 1, true, 80, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BarraAvanco"), gdjs.Combate_32CameraCode.GDBarraAvancoObjects1);
gdjs.copyArray(runtimeScene.getObjects("BarraOfusc"), gdjs.Combate_32CameraCode.GDBarraOfuscObjects1);
gdjs.copyArray(runtimeScene.getObjects("CamilaIcone"), gdjs.Combate_32CameraCode.GDCamilaIconeObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorFio"), gdjs.Combate_32CameraCode.GDCursorFioObjects1);
gdjs.copyArray(runtimeScene.getObjects("Esconderijo"), gdjs.Combate_32CameraCode.GDEsconderijoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Feixe"), gdjs.Combate_32CameraCode.GDFeixeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Fio"), gdjs.Combate_32CameraCode.GDFioObjects1);
gdjs.copyArray(runtimeScene.getObjects("Foco"), gdjs.Combate_32CameraCode.GDFocoObjects1);
gdjs.copyArray(runtimeScene.getObjects("FundoPainel"), gdjs.Combate_32CameraCode.GDFundoPainelObjects1);
gdjs.copyArray(runtimeScene.getObjects("Lente"), gdjs.Combate_32CameraCode.GDLenteObjects1);
gdjs.copyArray(runtimeScene.getObjects("RotuloAvanco"), gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1);
gdjs.copyArray(runtimeScene.getObjects("RotuloOfusc"), gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1);
gdjs.copyArray(runtimeScene.getObjects("SalaCamera"), gdjs.Combate_32CameraCode.GDSalaCameraObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoOrdem"), gdjs.Combate_32CameraCode.GDTextoOrdemObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoStatus"), gdjs.Combate_32CameraCode.GDTextoStatusObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(33).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.common.clamp(Math.round(runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber()), 1, 3));
}
{runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Status").setString("lutando");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(runtimeScene.getGame().getVariables().getFromIndex(19).getChild("Tipo").getAsNumber());
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDSalaCameraObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDSalaCameraObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFioObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFioObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCursorFioObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCursorFioObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDEsconderijoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDEsconderijoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCamilaIconeObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCamilaIconeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFocoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFocoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDLenteObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDLenteObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFeixeObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFeixeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraOfuscObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraOfuscObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDBarraAvancoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDBarraAvancoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoOrdemObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoOrdemObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDFundoPainelObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDFundoPainelObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDTextoStatusObjects1[i].setWrappingWidth(608);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c0").setString("VERMELHO");
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c1").setString("AZUL");
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c2").setString("AMARELO");
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c3").setString("VERDE");
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c4").setString("BRANCO");
}
{runtimeScene.getScene().getVariables().getFromIndex(36).getChild("c5").setString("ROXO");
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(2).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(33).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("CursorFio"), gdjs.Combate_32CameraCode.GDCursorFioObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(3).add(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(43).setNumber(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() - gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() - gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
{runtimeScene.getScene().getVariables().getFromIndex(41).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(38).setNumber(gdjs.evtTools.common.mod(runtimeScene.getScene().getVariables().getFromIndex(38).getAsNumber() + runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(39).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) + runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() * 10, runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(42).setNumber(Math.floor(runtimeScene.getScene().getVariables().getFromIndex(38).getAsNumber()));
}
{for(var i = 0, len = gdjs.Combate_32CameraCode.GDCursorFioObjects1.length ;i < len;++i) {
    gdjs.Combate_32CameraCode.GDCursorFioObjects1[i].setX(320 - runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() * 30 + runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() * 60 + 30);
}
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList15(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(33).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(21).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(56).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * (1 + runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() / 20));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(320 + Math.sin(runtimeScene.getScene().getVariables().getFromIndex(56).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() * 0.9 + runtimeScene.getScene().getVariables().getFromIndex(69).getAsNumber()) * 230 + Math.sin(runtimeScene.getScene().getVariables().getFromIndex(56).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() * 2.3 + runtimeScene.getScene().getVariables().getFromIndex(70).getAsNumber()) * 45);
}
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(175 + Math.sin(runtimeScene.getScene().getVariables().getFromIndex(56).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() * 1.4 + runtimeScene.getScene().getVariables().getFromIndex(71).getAsNumber()) * 95);
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList18(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(33).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).add(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(27).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * runtimeScene.getScene().getVariables().getFromIndex(63).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(62).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(1 + runtimeScene.getScene().getVariables().getFromIndex(30).getAsNumber() / 200);
}
{runtimeScene.getScene().getVariables().getFromIndex(59).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(60).setNumber(0);
}

{ //Subevents
gdjs.Combate_32CameraCode.eventsList19(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(33).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "fim") >= 2;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


};

gdjs.Combate_32CameraCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Combate_32CameraCode.GDFundoPainelObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects6.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects1.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects2.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects3.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects4.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects5.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects6.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects6.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects1.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects2.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects3.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects4.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects5.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects6.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects1.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects2.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects3.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects4.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects5.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects6.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects1.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects2.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects3.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects4.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects5.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects6.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects1.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects2.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects3.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects4.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects5.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects6.length = 0;

gdjs.Combate_32CameraCode.eventsList20(runtimeScene);
gdjs.Combate_32CameraCode.GDFundoPainelObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFundoPainelObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSalaCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFioObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCursorFioObjects6.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDEsconderijoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCamilaIconeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFocoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLenteObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFeixeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects1.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects2.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects3.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects4.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects5.length = 0;
gdjs.Combate_32CameraCode.GDBarraOfuscObjects6.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDBarraAvancoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRotuloOfuscObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRotuloAvancoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoTituloObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoStatusObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoAjudaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTextoOrdemObjects6.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects1.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects2.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects3.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects4.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects5.length = 0;
gdjs.Combate_32CameraCode.GDPlayerObjects6.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects1.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects2.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects3.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects4.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects5.length = 0;
gdjs.Combate_32CameraCode.GDObstacleObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSensorObjects6.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDInterativoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects1.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects2.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects3.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects4.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects5.length = 0;
gdjs.Combate_32CameraCode.GDDialogBoxObjects6.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects1.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects2.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects3.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects4.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects5.length = 0;
gdjs.Combate_32CameraCode.GDDialogTextObjects6.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDTransicaoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDFadeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDSombraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzLanternaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDVigiaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDPontoRotaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzVigiaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects1.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects2.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects3.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects4.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects5.length = 0;
gdjs.Combate_32CameraCode.GDLuzCameraObjects6.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDRetratoDialogoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudDesenhoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudIconeObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoObjects6.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects1.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects2.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects3.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects4.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects5.length = 0;
gdjs.Combate_32CameraCode.GDHudTextoPObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniMapaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniMarcaObjects6.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects1.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects2.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects3.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects4.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects5.length = 0;
gdjs.Combate_32CameraCode.GDMiniTextoObjects6.length = 0;


return;

}

gdjs['Combate_32CameraCode'] = gdjs.Combate_32CameraCode;
