var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Raster_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Raster',
                            popuplayertitle: 'Raster',
                            type: 'base',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Raster_1, 0]);
var format_siatka_2 = new ol.format.GeoJSON();
var features_siatka_2 = format_siatka_2.readFeatures(json_siatka_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_siatka_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_siatka_2.addFeatures(features_siatka_2);
var lyr_siatka_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_siatka_2, 
                style: style_siatka_2,
                popuplayertitle: 'siatka',
                interactive: true,
    title: 'siatka<br />\
    <img src="styles/legend/siatka_2_0.png" /> -91 - -40<br />\
    <img src="styles/legend/siatka_2_1.png" /> -40 - -22<br />\
    <img src="styles/legend/siatka_2_2.png" /> -22 - -8<br />\
    <img src="styles/legend/siatka_2_3.png" /> -8 - 3<br />\
    <img src="styles/legend/siatka_2_4.png" /> 3 - 25<br />' });
var format_kiedykolwiek_3 = new ol.format.GeoJSON();
var features_kiedykolwiek_3 = format_kiedykolwiek_3.readFeatures(json_kiedykolwiek_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kiedykolwiek_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kiedykolwiek_3.addFeatures(features_kiedykolwiek_3);
var lyr_kiedykolwiek_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kiedykolwiek_3, 
                style: style_kiedykolwiek_3,
                popuplayertitle: 'kiedykolwiek',
                interactive: true,
                title: '<img src="styles/legend/kiedykolwiek_3.png" /> kiedykolwiek'
            });
var format_vm02_4 = new ol.format.GeoJSON();
var features_vm02_4 = format_vm02_4.readFeatures(json_vm02_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vm02_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vm02_4.addFeatures(features_vm02_4);
var lyr_vm02_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vm02_4, 
                style: style_vm02_4,
                popuplayertitle: 'vm02',
                interactive: true,
                title: '<img src="styles/legend/vm02_4.png" /> vm02'
            });
var format_sent_5 = new ol.format.GeoJSON();
var features_sent_5 = format_sent_5.readFeatures(json_sent_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sent_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sent_5.addFeatures(features_sent_5);
var lyr_sent_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sent_5, 
                style: style_sent_5,
                popuplayertitle: 'sent',
                interactive: true,
                title: '<img src="styles/legend/sent_5.png" /> sent'
            });
var format_wig_6 = new ol.format.GeoJSON();
var features_wig_6 = format_wig_6.readFeatures(json_wig_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_wig_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_wig_6.addFeatures(features_wig_6);
var lyr_wig_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_wig_6, 
                style: style_wig_6,
                popuplayertitle: 'wig',
                interactive: true,
                title: '<img src="styles/legend/wig_6.png" /> wig'
            });
var format_zawsze_7 = new ol.format.GeoJSON();
var features_zawsze_7 = format_zawsze_7.readFeatures(json_zawsze_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zawsze_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zawsze_7.addFeatures(features_zawsze_7);
var lyr_zawsze_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zawsze_7, 
                style: style_zawsze_7,
                popuplayertitle: 'zawsze',
                interactive: true,
                title: '<img src="styles/legend/zawsze_7.png" /> zawsze'
            });

lyr_OpenStreetMap_0.setVisible(false);lyr_Raster_1.setVisible(false);lyr_siatka_2.setVisible(true);lyr_kiedykolwiek_3.setVisible(true);lyr_vm02_4.setVisible(true);lyr_sent_5.setVisible(true);lyr_wig_6.setVisible(true);lyr_zawsze_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Raster_1,lyr_siatka_2,lyr_kiedykolwiek_3,lyr_vm02_4,lyr_sent_5,lyr_wig_6,lyr_zawsze_7];
lyr_siatka_2.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'GRID_ID': 'GRID_ID', 'proc_hist_': 'proc_hist_', 'proc_vmap_': 'proc_vmap_', 'proc_sen_C': 'proc_sen_C', 'roz_AB': 'roz_AB', 'roz_BC': 'roz_BC', });
lyr_kiedykolwiek_3.set('fieldAliases', {'FID_bug3_M': 'FID_bug3_M', 'Shape_Leng': 'Shape_Leng', 'Id': 'Id', 'FID_vmap20': 'FID_vmap20', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_sentin': 'FID_sentin', 'Id_12': 'Id_12', 'gridcode': 'gridcode', 'Shape_Le_1': 'Shape_Le_1', 'InPoly_FID': 'InPoly_FID', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_vm02_4.set('fieldAliases', {'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'obw': 'obw', 'pow': 'pow', 'wsp_zwa': 'wsp_zwa', });
lyr_sent_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'InPoly_FID': 'InPoly_FID', 'obwod': 'obwod', 'pow': 'pow', 'wsp_zw': 'wsp_zw', });
lyr_wig_6.set('fieldAliases', {'obw': 'obw', 'pow': 'pow', 'wsp_zw': 'wsp_zw', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_zawsze_7.set('fieldAliases', {'FID_bug3_M': 'FID_bug3_M', 'Shape_Leng': 'Shape_Leng', 'Id': 'Id', 'FID_sentin': 'FID_sentin', 'Id_1': 'Id_1', 'gridcode': 'gridcode', 'Shape_Le_1': 'Shape_Le_1', 'InPoly_FID': 'InPoly_FID', 'FID_vmap20': 'FID_vmap20', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID_12', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_siatka_2.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'GRID_ID': 'TextEdit', 'proc_hist_': 'TextEdit', 'proc_vmap_': 'TextEdit', 'proc_sen_C': 'TextEdit', 'roz_AB': 'TextEdit', 'roz_BC': 'TextEdit', });
lyr_kiedykolwiek_3.set('fieldImages', {'FID_bug3_M': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Id': 'TextEdit', 'FID_vmap20': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_1': 'TextEdit', 'FID_sentin': 'TextEdit', 'Id_12': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'InPoly_FID': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_vm02_4.set('fieldImages', {'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'obw': 'TextEdit', 'pow': 'TextEdit', 'wsp_zwa': 'TextEdit', });
lyr_sent_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'InPoly_FID': 'TextEdit', 'obwod': 'TextEdit', 'pow': 'TextEdit', 'wsp_zw': 'TextEdit', });
lyr_wig_6.set('fieldImages', {'obw': 'TextEdit', 'pow': 'TextEdit', 'wsp_zw': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_zawsze_7.set('fieldImages', {'FID_bug3_M': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Id': 'TextEdit', 'FID_sentin': 'TextEdit', 'Id_1': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'InPoly_FID': 'TextEdit', 'FID_vmap20': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_12': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_siatka_2.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'GRID_ID': 'no label', 'proc_hist_': 'no label', 'proc_vmap_': 'inline label - always visible', 'proc_sen_C': 'inline label - always visible', 'roz_AB': 'no label', 'roz_BC': 'no label', });
lyr_kiedykolwiek_3.set('fieldLabels', {'FID_bug3_M': 'no label', 'Shape_Leng': 'no label', 'Id': 'no label', 'FID_vmap20': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_1': 'no label', 'FID_sentin': 'no label', 'Id_12': 'no label', 'gridcode': 'no label', 'Shape_Le_1': 'no label', 'InPoly_FID': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_vm02_4.set('fieldLabels', {'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'obw': 'no label', 'pow': 'no label', 'wsp_zwa': 'no label', });
lyr_sent_5.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'InPoly_FID': 'no label', 'obwod': 'no label', 'pow': 'no label', 'wsp_zw': 'no label', });
lyr_wig_6.set('fieldLabels', {'obw': 'no label', 'pow': 'no label', 'wsp_zw': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_zawsze_7.set('fieldLabels', {'FID_bug3_M': 'no label', 'Shape_Leng': 'no label', 'Id': 'no label', 'FID_sentin': 'no label', 'Id_1': 'no label', 'gridcode': 'no label', 'Shape_Le_1': 'no label', 'InPoly_FID': 'no label', 'FID_vmap20': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_12': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_zawsze_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});