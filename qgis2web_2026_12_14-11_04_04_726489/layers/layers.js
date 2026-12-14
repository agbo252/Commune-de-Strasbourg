var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Communedestrasbourgcopie_1 = new ol.format.GeoJSON();
var features_Communedestrasbourgcopie_1 = format_Communedestrasbourgcopie_1.readFeatures(json_Communedestrasbourgcopie_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Communedestrasbourgcopie_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Communedestrasbourgcopie_1.addFeatures(features_Communedestrasbourgcopie_1);
var lyr_Communedestrasbourgcopie_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Communedestrasbourgcopie_1, 
                style: style_Communedestrasbourgcopie_1,
                popuplayertitle: 'Commune de strasbourg  copie',
                interactive: true,
                title: '<img src="styles/legend/Communedestrasbourgcopie_1.png" /> Commune de strasbourg  copie'
            });
var format_ParcsetRservesStrasbougcopie_2 = new ol.format.GeoJSON();
var features_ParcsetRservesStrasbougcopie_2 = format_ParcsetRservesStrasbougcopie_2.readFeatures(json_ParcsetRservesStrasbougcopie_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ParcsetRservesStrasbougcopie_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParcsetRservesStrasbougcopie_2.addFeatures(features_ParcsetRservesStrasbougcopie_2);
var lyr_ParcsetRservesStrasbougcopie_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParcsetRservesStrasbougcopie_2, 
                style: style_ParcsetRservesStrasbougcopie_2,
                popuplayertitle: 'Parcs et Réserves Strasboug copie',
                interactive: true,
                title: '<img src="styles/legend/ParcsetRservesStrasbougcopie_2.png" /> Parcs et Réserves Strasboug copie'
            });
var format_Routes_importantes_Strasbourgroutes_importantes_3 = new ol.format.GeoJSON();
var features_Routes_importantes_Strasbourgroutes_importantes_3 = format_Routes_importantes_Strasbourgroutes_importantes_3.readFeatures(json_Routes_importantes_Strasbourgroutes_importantes_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Routes_importantes_Strasbourgroutes_importantes_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Routes_importantes_Strasbourgroutes_importantes_3.addFeatures(features_Routes_importantes_Strasbourgroutes_importantes_3);
var lyr_Routes_importantes_Strasbourgroutes_importantes_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Routes_importantes_Strasbourgroutes_importantes_3, 
                style: style_Routes_importantes_Strasbourgroutes_importantes_3,
                popuplayertitle: 'Routes_importantes_Strasbourg — routes_importantes',
                interactive: true,
    title: 'Routes_importantes_Strasbourg — routes_importantes<br />\
    <img src="styles/legend/Routes_importantes_Strasbourgroutes_importantes_3_0.png" /> Bretelle<br />\
    <img src="styles/legend/Routes_importantes_Strasbourgroutes_importantes_3_1.png" /> Rond-point<br />\
    <img src="styles/legend/Routes_importantes_Strasbourgroutes_importantes_3_2.png" /> Route à 1 chaussée<br />\
    <img src="styles/legend/Routes_importantes_Strasbourgroutes_importantes_3_3.png" /> Route à 2 chaussées<br />\
    <img src="styles/legend/Routes_importantes_Strasbourgroutes_importantes_3_4.png" /> Type autoroutier<br />' });
var format_Coursdeaustrasbourg_4 = new ol.format.GeoJSON();
var features_Coursdeaustrasbourg_4 = format_Coursdeaustrasbourg_4.readFeatures(json_Coursdeaustrasbourg_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Coursdeaustrasbourg_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Coursdeaustrasbourg_4.addFeatures(features_Coursdeaustrasbourg_4);
var lyr_Coursdeaustrasbourg_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Coursdeaustrasbourg_4, 
                style: style_Coursdeaustrasbourg_4,
                popuplayertitle: 'Cours d\'eau strasbourg ',
                interactive: true,
                title: '<img src="styles/legend/Coursdeaustrasbourg_4.png" /> Cours d\'eau strasbourg '
            });
var format_Garedevoyagestarsbourg_5 = new ol.format.GeoJSON();
var features_Garedevoyagestarsbourg_5 = format_Garedevoyagestarsbourg_5.readFeatures(json_Garedevoyagestarsbourg_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Garedevoyagestarsbourg_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Garedevoyagestarsbourg_5.addFeatures(features_Garedevoyagestarsbourg_5);
var lyr_Garedevoyagestarsbourg_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Garedevoyagestarsbourg_5, 
                style: style_Garedevoyagestarsbourg_5,
                popuplayertitle: 'Gare de voyage starsbourg ',
                interactive: true,
                title: '<img src="styles/legend/Garedevoyagestarsbourg_5.png" /> Gare de voyage starsbourg '
            });
var format_Tramwaysatations_6 = new ol.format.GeoJSON();
var features_Tramwaysatations_6 = format_Tramwaysatations_6.readFeatures(json_Tramwaysatations_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tramwaysatations_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tramwaysatations_6.addFeatures(features_Tramwaysatations_6);
var lyr_Tramwaysatations_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tramwaysatations_6, 
                style: style_Tramwaysatations_6,
                popuplayertitle: 'Tramway satations ',
                interactive: true,
                title: '<img src="styles/legend/Tramwaysatations_6.png" /> Tramway satations '
            });
var group_volution_diachronique = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Évolution_diachronique'});
var group_Pop_par_iris = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Pop_par_iris'});
var group_Parcs_par_iris = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Parcs_par_iris'});
var group_Prsentation_Strasbourg = new ol.layer.Group({
                                layers: [lyr_Communedestrasbourgcopie_1,lyr_ParcsetRservesStrasbougcopie_2,lyr_Routes_importantes_Strasbourgroutes_importantes_3,lyr_Coursdeaustrasbourg_4,lyr_Garedevoyagestarsbourg_5,lyr_Tramwaysatations_6,],
                                fold: 'open',
                                title: 'Présentation_Strasbourg'});
var group_Localisation_strasbourg = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Localisation_strasbourg'});

lyr_ESRIGraylight_0.setVisible(true);lyr_Communedestrasbourgcopie_1.setVisible(true);lyr_ParcsetRservesStrasbougcopie_2.setVisible(true);lyr_Routes_importantes_Strasbourgroutes_importantes_3.setVisible(true);lyr_Coursdeaustrasbourg_4.setVisible(true);lyr_Garedevoyagestarsbourg_5.setVisible(true);lyr_Tramwaysatations_6.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,group_Prsentation_Strasbourg];
lyr_Communedestrasbourgcopie_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'NOM': 'NOM', 'NOM_M': 'NOM_M', 'INSEE_COM': 'INSEE_COM', 'STATUT': 'STATUT', 'POPULATION': 'POPULATION', 'INSEE_CAN': 'INSEE_CAN', 'INSEE_ARR': 'INSEE_ARR', 'INSEE_DEP': 'INSEE_DEP', 'INSEE_REG': 'INSEE_REG', 'SIREN_EPCI': 'SIREN_EPCI', });
lyr_ParcsetRservesStrasbougcopie_2.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'nature_detaillee': 'nature_detaillee', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'fictif': 'fictif', 'etat_de_l_objet': 'etat_de_l_objet', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', });
lyr_Routes_importantes_Strasbourgroutes_importantes_3.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'importance': 'importance', 'nom_collaboratif_gauche': 'nom_collaboratif_gauche', 'nombre_de_voies': 'nombre_de_voies', 'vitesse_moyenne_vl': 'vitesse_moyenne_vl', 'role': 'role', });
lyr_Coursdeaustrasbourg_4.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_hydrographique': 'code_hydrographique', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'importance': 'importance', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'statut': 'statut', 'influence_de_la_maree': 'influence_de_la_maree', 'caractere_permanent': 'caractere_permanent', 'commentaire_sur_l_objet_hydro': 'commentaire_sur_l_objet_hydro', });
lyr_Garedevoyagestarsbourg_5.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'nature_detaillee': 'nature_detaillee', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'nom_commercial': 'nom_commercial', 'importance': 'importance', 'numero': 'numero', 'fictif': 'fictif', 'adresse_postale': 'adresse_postale', 'etat_de_l_objet': 'etat_de_l_objet', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', 'methode_d_acquisition_altimetrique': 'methode_d_acquisition_altimetrique', 'precision_altimetrique': 'precision_altimetrique', 'insee_commune': 'insee_commune', 'commune': 'commune', 'identifiant_voie_ban': 'identifiant_voie_ban', 'id_ban_odonyme': 'id_ban_odonyme', });
lyr_Tramwaysatations_6.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'nature_detaillee': 'nature_detaillee', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'nom_commercial': 'nom_commercial', 'importance': 'importance', 'numero': 'numero', 'fictif': 'fictif', 'adresse_postale': 'adresse_postale', 'etat_de_l_objet': 'etat_de_l_objet', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', 'methode_d_acquisition_altimetrique': 'methode_d_acquisition_altimetrique', 'precision_altimetrique': 'precision_altimetrique', 'insee_commune': 'insee_commune', 'commune': 'commune', 'identifiant_voie_ban': 'identifiant_voie_ban', 'id_ban_odonyme': 'id_ban_odonyme', });
lyr_Communedestrasbourgcopie_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'NOM': 'TextEdit', 'NOM_M': 'TextEdit', 'INSEE_COM': 'TextEdit', 'STATUT': 'TextEdit', 'POPULATION': 'Range', 'INSEE_CAN': 'TextEdit', 'INSEE_ARR': 'TextEdit', 'INSEE_DEP': 'TextEdit', 'INSEE_REG': 'TextEdit', 'SIREN_EPCI': 'TextEdit', });
lyr_ParcsetRservesStrasbougcopie_2.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nature': 'TextEdit', 'nature_detaillee': 'TextEdit', 'toponyme': 'TextEdit', 'statut_du_toponyme': 'TextEdit', 'fictif': 'CheckBox', 'etat_de_l_objet': 'TextEdit', 'date_creation': 'DateTime', 'date_modification': 'DateTime', 'date_d_apparition': 'DateTime', 'date_de_confirmation': 'DateTime', 'sources': 'TextEdit', 'identifiants_sources': 'TextEdit', 'methode_d_acquisition_planimetrique': 'TextEdit', 'precision_planimetrique': 'TextEdit', });
lyr_Routes_importantes_Strasbourgroutes_importantes_3.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nature': 'TextEdit', 'importance': 'TextEdit', 'nom_collaboratif_gauche': 'TextEdit', 'nombre_de_voies': 'TextEdit', 'vitesse_moyenne_vl': 'Range', 'role': 'TextEdit', });
lyr_Coursdeaustrasbourg_4.set('fieldImages', {'fid': '', 'cleabs': 'TextEdit', 'code_hydrographique': 'TextEdit', 'toponyme': 'TextEdit', 'statut_du_toponyme': 'TextEdit', 'importance': 'TextEdit', 'date_creation': 'DateTime', 'date_modification': 'DateTime', 'date_d_apparition': 'DateTime', 'date_de_confirmation': 'DateTime', 'sources': 'TextEdit', 'identifiants_sources': 'TextEdit', 'statut': 'TextEdit', 'influence_de_la_maree': 'CheckBox', 'caractere_permanent': 'CheckBox', 'commentaire_sur_l_objet_hydro': 'TextEdit', });
lyr_Garedevoyagestarsbourg_5.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nature': 'TextEdit', 'nature_detaillee': 'TextEdit', 'toponyme': 'TextEdit', 'statut_du_toponyme': 'TextEdit', 'nom_commercial': 'TextEdit', 'importance': 'TextEdit', 'numero': 'TextEdit', 'fictif': 'CheckBox', 'adresse_postale': 'TextEdit', 'etat_de_l_objet': 'TextEdit', 'date_creation': 'DateTime', 'date_modification': 'DateTime', 'date_d_apparition': 'DateTime', 'date_de_confirmation': 'DateTime', 'sources': 'TextEdit', 'identifiants_sources': 'TextEdit', 'methode_d_acquisition_planimetrique': 'TextEdit', 'precision_planimetrique': 'TextEdit', 'methode_d_acquisition_altimetrique': 'TextEdit', 'precision_altimetrique': 'TextEdit', 'insee_commune': 'TextEdit', 'commune': 'TextEdit', 'identifiant_voie_ban': 'TextEdit', 'id_ban_odonyme': 'TextEdit', });
lyr_Tramwaysatations_6.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nature': 'TextEdit', 'nature_detaillee': 'TextEdit', 'toponyme': 'TextEdit', 'statut_du_toponyme': 'TextEdit', 'nom_commercial': 'TextEdit', 'importance': 'TextEdit', 'numero': 'TextEdit', 'fictif': 'CheckBox', 'adresse_postale': 'TextEdit', 'etat_de_l_objet': 'TextEdit', 'date_creation': 'DateTime', 'date_modification': 'DateTime', 'date_d_apparition': 'DateTime', 'date_de_confirmation': 'DateTime', 'sources': 'TextEdit', 'identifiants_sources': 'TextEdit', 'methode_d_acquisition_planimetrique': 'TextEdit', 'precision_planimetrique': 'TextEdit', 'methode_d_acquisition_altimetrique': 'TextEdit', 'precision_altimetrique': 'TextEdit', 'insee_commune': 'TextEdit', 'commune': 'TextEdit', 'identifiant_voie_ban': 'TextEdit', 'id_ban_odonyme': 'TextEdit', });
lyr_Communedestrasbourgcopie_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'NOM': 'no label', 'NOM_M': 'no label', 'INSEE_COM': 'no label', 'STATUT': 'no label', 'POPULATION': 'no label', 'INSEE_CAN': 'no label', 'INSEE_ARR': 'no label', 'INSEE_DEP': 'no label', 'INSEE_REG': 'no label', 'SIREN_EPCI': 'no label', });
lyr_ParcsetRservesStrasbougcopie_2.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nature': 'no label', 'nature_detaillee': 'no label', 'toponyme': 'no label', 'statut_du_toponyme': 'no label', 'fictif': 'no label', 'etat_de_l_objet': 'no label', 'date_creation': 'no label', 'date_modification': 'no label', 'date_d_apparition': 'no label', 'date_de_confirmation': 'no label', 'sources': 'no label', 'identifiants_sources': 'no label', 'methode_d_acquisition_planimetrique': 'no label', 'precision_planimetrique': 'no label', });
lyr_Routes_importantes_Strasbourgroutes_importantes_3.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nature': 'no label', 'importance': 'no label', 'nom_collaboratif_gauche': 'no label', 'nombre_de_voies': 'no label', 'vitesse_moyenne_vl': 'no label', 'role': 'no label', });
lyr_Coursdeaustrasbourg_4.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'code_hydrographique': 'no label', 'toponyme': 'no label', 'statut_du_toponyme': 'no label', 'importance': 'no label', 'date_creation': 'no label', 'date_modification': 'no label', 'date_d_apparition': 'no label', 'date_de_confirmation': 'no label', 'sources': 'no label', 'identifiants_sources': 'no label', 'statut': 'no label', 'influence_de_la_maree': 'no label', 'caractere_permanent': 'no label', 'commentaire_sur_l_objet_hydro': 'no label', });
lyr_Garedevoyagestarsbourg_5.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nature': 'no label', 'nature_detaillee': 'no label', 'toponyme': 'no label', 'statut_du_toponyme': 'no label', 'nom_commercial': 'no label', 'importance': 'no label', 'numero': 'no label', 'fictif': 'no label', 'adresse_postale': 'no label', 'etat_de_l_objet': 'no label', 'date_creation': 'no label', 'date_modification': 'no label', 'date_d_apparition': 'no label', 'date_de_confirmation': 'no label', 'sources': 'no label', 'identifiants_sources': 'no label', 'methode_d_acquisition_planimetrique': 'no label', 'precision_planimetrique': 'no label', 'methode_d_acquisition_altimetrique': 'no label', 'precision_altimetrique': 'no label', 'insee_commune': 'no label', 'commune': 'no label', 'identifiant_voie_ban': 'no label', 'id_ban_odonyme': 'no label', });
lyr_Tramwaysatations_6.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nature': 'no label', 'nature_detaillee': 'no label', 'toponyme': 'no label', 'statut_du_toponyme': 'no label', 'nom_commercial': 'no label', 'importance': 'no label', 'numero': 'no label', 'fictif': 'no label', 'adresse_postale': 'no label', 'etat_de_l_objet': 'no label', 'date_creation': 'no label', 'date_modification': 'no label', 'date_d_apparition': 'no label', 'date_de_confirmation': 'no label', 'sources': 'no label', 'identifiants_sources': 'no label', 'methode_d_acquisition_planimetrique': 'no label', 'precision_planimetrique': 'no label', 'methode_d_acquisition_altimetrique': 'no label', 'precision_altimetrique': 'no label', 'insee_commune': 'no label', 'commune': 'no label', 'identifiant_voie_ban': 'no label', 'id_ban_odonyme': 'no label', });
lyr_Tramwaysatations_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});