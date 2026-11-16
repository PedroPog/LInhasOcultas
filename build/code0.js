gdjs.Intro_32LogoCode = {};
gdjs.Intro_32LogoCode.localVariables = [];
gdjs.Intro_32LogoCode.idToCallbackMap = new Map();
gdjs.Intro_32LogoCode.GDLogoEquipeObjects1= [];
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2= [];
gdjs.Intro_32LogoCode.GDPlayerObjects1= [];
gdjs.Intro_32LogoCode.GDPlayerObjects2= [];
gdjs.Intro_32LogoCode.GDObstacleObjects1= [];
gdjs.Intro_32LogoCode.GDObstacleObjects2= [];
gdjs.Intro_32LogoCode.GDSensorObjects1= [];
gdjs.Intro_32LogoCode.GDSensorObjects2= [];
gdjs.Intro_32LogoCode.GDInterativoObjects1= [];
gdjs.Intro_32LogoCode.GDInterativoObjects2= [];
gdjs.Intro_32LogoCode.GDDialogBoxObjects1= [];
gdjs.Intro_32LogoCode.GDDialogBoxObjects2= [];
gdjs.Intro_32LogoCode.GDDialogTextObjects1= [];
gdjs.Intro_32LogoCode.GDDialogTextObjects2= [];
gdjs.Intro_32LogoCode.GDTransicaoObjects1= [];
gdjs.Intro_32LogoCode.GDTransicaoObjects2= [];
gdjs.Intro_32LogoCode.GDFadeObjects1= [];
gdjs.Intro_32LogoCode.GDFadeObjects2= [];
gdjs.Intro_32LogoCode.GDSombraObjects1= [];
gdjs.Intro_32LogoCode.GDSombraObjects2= [];
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1= [];
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2= [];
gdjs.Intro_32LogoCode.GDVigiaObjects1= [];
gdjs.Intro_32LogoCode.GDVigiaObjects2= [];
gdjs.Intro_32LogoCode.GDPontoRotaObjects1= [];
gdjs.Intro_32LogoCode.GDPontoRotaObjects2= [];
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1= [];
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2= [];
gdjs.Intro_32LogoCode.GDCameraObjects1= [];
gdjs.Intro_32LogoCode.GDCameraObjects2= [];
gdjs.Intro_32LogoCode.GDLuzCameraObjects1= [];
gdjs.Intro_32LogoCode.GDLuzCameraObjects2= [];
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1= [];
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2= [];
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1= [];
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2= [];
gdjs.Intro_32LogoCode.GDHudIconeObjects1= [];
gdjs.Intro_32LogoCode.GDHudIconeObjects2= [];
gdjs.Intro_32LogoCode.GDHudTextoObjects1= [];
gdjs.Intro_32LogoCode.GDHudTextoObjects2= [];
gdjs.Intro_32LogoCode.GDHudTextoPObjects1= [];
gdjs.Intro_32LogoCode.GDHudTextoPObjects2= [];
gdjs.Intro_32LogoCode.GDMiniMapaObjects1= [];
gdjs.Intro_32LogoCode.GDMiniMapaObjects2= [];
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1= [];
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2= [];
gdjs.Intro_32LogoCode.GDMiniTextoObjects1= [];
gdjs.Intro_32LogoCode.GDMiniTextoObjects2= [];


gdjs.Intro_32LogoCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LogoEquipe"), gdjs.Intro_32LogoCode.GDLogoEquipeObjects1);
{gdjs.evtTools.sound.playMusic(runtimeScene, "Trilhas/Trilha-equipe.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length ;i < len;++i) {
    gdjs.Intro_32LogoCode.GDLogoEquipeObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LogoEquipe"), gdjs.Intro_32LogoCode.GDLogoEquipeObjects1);
{for(var i = 0, len = gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length ;i < len;++i) {
    gdjs.Intro_32LogoCode.GDLogoEquipeObjects1[i].getBehavior("Opacity").setOpacity(255 * gdjs.evtTools.common.clamp(Math.min(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) / 1.2, (6.6 - gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene)) / 1.0), 0, 1));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) >= 7.3);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu Principal", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu Principal", false);
}
}

}


};

gdjs.Intro_32LogoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects2.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects1.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects2.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects2.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects2.length = 0;

gdjs.Intro_32LogoCode.eventsList0(runtimeScene);
gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects2.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects1.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects2.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects2.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects2.length = 0;


return;

}

gdjs['Intro_32LogoCode'] = gdjs.Intro_32LogoCode;
