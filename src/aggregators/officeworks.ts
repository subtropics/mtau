import axios from "axios";
import type { AggregatedDrink, Aggregator } from "../interfaces/aggregator.js";
import { Drink } from "../interfaces/drinks.js";
import { identify } from "../helpers/nameHeuristic.js";
import { si2litre } from "../helpers/si2litre.js";

// i stole this from the insomnia code generator lmao
// and i stole the basis of this from chemistWarehouse.ts -lily
const options = {
    method: "POST",
    url: "https://k535caawve-3.algolianet.com/1/indexes/*/queries",
    params: {
        "x-algolia-agent":
            "Algolia for JavaScript (3.35.1); Browser (lite); react (16.14.0); react-instantsearch (5.7.0); JS Helper (2.28.1)",
    },
    headers: {
        "x-algolia-api-key": "ac21e96c6df6ec82f0021449ad7014d7",
        "x-algolia-application-id": "K535CAAWVE",
        Referer: "https://www.officeworks.com.au/",
    },
    data: {
        requests: [
            {
                indexName: "prod-product-wc-bestmatch-personal",
                params: "query=&hitsPerPage=24&maxValuesPerFacet=10&page=0&analyticsTags=%5B%22browse%22%5D&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&clickAnalytics=true&optionalFilters=%5B%22availState%3ANSW%22%5D&sumOrFiltersScores=true&filters=(categorySeoPaths%3A%22workplace-supplies%2Ftea--coffee-beverages%2Fsoft-drinks%22)&ruleContexts=%5B%22workplace-supplies_tea--coffee-beverages_soft-drinks%22%2C%22workplace-supplies%22%2C%22tea--coffee-beverages%22%2C%22soft-drinks%22%2C%22Guest%22%5D&facets=%5B%22stackableFurniture%22%2C%22copilotPc%22%2C%22footRing%22%2C%22suitableOutdoors%22%2C%22graphicsCardSeries%22%2C%22sizeDescription%22%2C%22finishtype%22%2C%22magsafeCompatible%22%2C%22diameter%22%2C%22materialType%22%2C%22outerDisplaySize%22%2C%22foamThickness%22%2C%22shopByGrade%22%2C%22dinkusBYOD%22%2C%22includesInkTonerConsumables%22%2C%22chairHeadrest%22%2C%22suitableWristSizeFit%22%2C%22operatingHand%22%2C%22printingTechnologyLabels%22%2C%22chairAdjLumbar%22%2C%22laminatorSuitableUsage%22%2C%22responseTime%22%2C%22MinimumUserHeight%22%2C%22storageRecommendations%22%2C%22dryingInstructions%22%2C%223DPrintTPUShoreHardness%22%2C%22byodDeviceType%22%2C%22greenerChoice%22%2C%223DPrintBedTempRange%22%2C%223DPrintRecommendedPrintSpeed%22%2C%22powerBatteryChargeAmpHours%22%2C%22PaintBaseType%22%2C%22playMode%22%2C%22storageHDCapacity%22%2C%223DPrintCoolingFanRequired%22%2C%22aIEnabled%22%2C%223DPrintExtrusionTempRange%22%2C%22gamingPlatform%22%2C%22classificationRating%22%2C%22genre%22%2C%223DPrintMaterialType%22%2C%22caseMaxRulerLengthCapacity%22%2C%223DPrintVentilationRequired%22%2C%22wifiStandard%22%2C%22throwDistance%22%2C%22dinkusLowPrices%22%2C%22copilotButton%22%2C%22paintSeries%22%2C%22foamType%22%2C%22productRange%22%2C%22dinkusBestValue%22%2C%22totalNumberOfLabels%22%2C%22lockCombinationChangeable%22%2C%22footRingAdjustable%22%2C%22freeSyncCompatible%22%2C%22shelfNumberShelves%22%2C%22colourCapability%22%2C%22pivotAdjustment%22%2C%22curriculumCode%22%2C%22shopBySubject%22%2C%22swivelAdjustment%22%2C%22gSyncCompatible%22%2C%22noiseCancelling%22%2C%22australianMade%22%2C%22tiltAdjustment%22%2C%22selfAdhesive%22%2C%22industryType%22%2C%22maxLoadWeight%22%2C%22bagStyle%22%2C%22connectivity%22%2C%22travelRegion%22%2C%22ChargePorts%22%2C%22adjustableHeight%22%2C%22broadbandGen%22%2C%22rangedOnline%22%2C%22handsetIncludedHandsets%22%2C%22photoCapacityQuantity%22%2C%22carpetThickness%22%2C%22materialFacet%22%2C%22recommendedUse%22%2C%22rangedRetail%22%2C%22commercialGrade%22%2C%22warrantyFacet%22%2C%22bluetoothCompatibility%22%2C%22frameStyle%22%2C%22tsaApproved%22%2C%22refreshRate%22%2C%22compatibabilityCustomFitAndroid%22%2C%22diaryLayout%22%2C%22compatibabilityCustomFitApple%22%2C%22performanceMaxThickness%22%2C%22videoResolution%22%2C%22printingTechnologyPrinters%22%2C%22storageInstalledStorageType%22%2C%22deskType%22%2C%22deskFeatures%22%2C%22maximumPowerRating%22%2C%22learningSkillsFocus%22%2C%22bindingCombType%22%2C%22afrdiRating%22%2C%22numberOfUsb20Ports%22%2C%22performanceHealthMonitoringFunctions%22%2C%22usbFlashLidType%22%2C%22capacityKeys%22%2C%22heightRange%22%2C%22chairAdjBackTilt%22%2C%22operatingSystemEdition%22%2C%22numberOfReamsPerCarton%22%2C%22numberOfPowerPorts%22%2C%22fitsDevice%22%2C%22padSheets%22%2C%22chairAdjSeatDepth%22%2C%22numberOfUsb32Ports%22%2C%222SidedPrinting%22%2C%22boardSizeFacet%22%2C%22printerConnectivityTechnology%22%2C%22performanceBrightness%22%2C%22performanceResolution%22%2C%22numberOfProcessorCores%22%2C%22processorClockSpeed%22%2C%22multipackSize%22%2C%22scannerType%22%2C%22connectivityTechnology%22%2C%222sidedScanning%22%2C%22performanceEstimatedCartridgeYieldSheets%22%2C%22optusPlanType%22%2C%22maxSupportedDocumentSize%22%2C%22earPlacement%22%2C%22deviceConnectivityTechnology%22%2C%22audioOutput%22%2C%22socketType%22%2C%22deviceCaseCompatibility%22%2C%22pictureSize%22%2C%22shelfMaxLoadShelf%22%2C%22flightTime%22%2C%22powerPowerType%22%2C%22rollLength%22%2C%22wallStrengthThickness%22%2C%22runTimeHours%22%2C%22staplingCapacity%22%2C%22tipSize%22%2C%22capacityBinder%22%2C%22labelsPerSheetRoll%22%2C%22inputOutputCableType%22%2C%22securityLevel%22%2C%22powerBatteryTechnology%22%2C%22licenceValidityPeriod%22%2C%22deviceLocation%22%2C%22powerSource%22%2C%22opticalZoom%22%2C%22learningAgeRange%22%2C%22caseFeaturesNumberOfCompartments%22%2C%22serviceProvider%22%2C%22chassisType%22%2C%22shelfHeightAdjust%22%2C%22tapeWidth%22%2C%22primaryCameraVideo%22%2C%22topSurfaceDepth%22%2C%22topSurfaceWidth%22%2C%22labellerKeyboardLayout%22%2C%22placementPlacingMounting%22%2C%22colour%22%2C%22ringRingSize%22%2C%22fullSizeInnerDimensions%22%2C%22smartHomeCompatibility%22%2C%22protection%22%2C%22unitsOfMeasure%22%2C%22rulerLength%22%2C%22lightBulbType%22%2C%22sizeNumber%22%2C%22protectionType%22%2C%22wastebinCapacityRange%22%2C%22sharpenerSize%22%2C%22connectivityDisplayConnections%22%2C%22sizeCapacity%22%2C%22stylusPenIncluded%22%2C%22labellingHomeUseFacet%22%2C%22labellingOfficeUseFacet%22%2C%22portsTotalNumberOfNetworkingPorts%22%2C%22brushShape%22%2C%22softwareDistributionMedia%22%2C%22chairAdjChairTilt%22%2C%22numberOfUsb30Ports%22%2C%22surgeSuppression%22%2C%22processorType%22%2C%22processorManufacturer%22%2C%22ramInstalledSize%22%2C%22placementVesaMountCompatibility%22%2C%22performanceApproximateNumberOfImpressions%22%2C%22chairAdjSeatTilt%22%2C%22runTime%22%2C%22connectivityWifiBands%22%2C%22brushhairtype%22%2C%22papersize%22%2C%22ciewhiteness%22%2C%22boardSurfmaterial%22%2C%22microphoneType%22%2C%22numberOfRings%22%2C%22spineSize%22%2C%22dualSimCompatible%22%2C%22chairAdjBackHeight%22%2C%22maxProcessorClockSpeed%22%2C%22performanceShredderCutType%22%2C%22licenceType%22%2C%22byodAge%22%2C%22audioSource%22%2C%22stampInking%22%2C%22secondaryProcessorType%22%2C%22hardDriveType%22%2C%22portsNumberOfUsbChargePorts%22%2C%22skillLevel%22%2C%22storageHardDriveCapacity%22%2C%22labellingIndustrialUseFacet%22%2C%22restTime%22%2C%22glutenFree%22%2C%22connectivityDisplayConnectionsPanels%22%2C%22rulingType%22%2C%22displayResolution%22%2C%22automaticPaperFeed%22%2C%22keyboardCompatibility%22%2C%22connectorType%22%2C%22paperWeightGsm%22%2C%22touchScreen%22%2C%222SidedCopying%22%2C%22baseWheels%22%2C%22iPadGeneration%22%2C%22storageHardDriveCapacityComputingDevices%22%2C%22contentLayout%22%2C%22storageIncludedFlashMemory%22%2C%22supportedMemoryCards%22%2C%22operatingPlatformCompatibility%22%2C%22scannerScanResolution%22%2C%22foldedDimensions%22%2C%22automaticDocumentFeederCapacity%22%2C%22switched%22%2C%22100RecycledProduct%22%2C%22maximumRecommendedDailyUsage%22%2C%22cableLength%22%2C%22numberOfUsb31Ports%22%2C%22displaySize%22%2C%22brand%22%2C%22performancePrintResolution%22%2C%22displayPanelType%22%2C%22envelopeSize%22%2C%22interfaceHardDrive%22%2C%22stapleSize%22%2C%22maximumPunchingCapacity%22%2C%22storageStorageCapacity%22%2C%22bulkbuyOnline%22%2C%22storageInternalMemorySize%22%2C%22chairArmrests%22%2C%22interfaceType%22%2C%22lidIncluded%22%2C%22up1Category%22%2C%22price%22%2C%22catPaths%22%2C%22availability%22%2C%22categorySeoPaths%22%2C%22price%22%2C%22brand%22%2C%22colour%22%2C%22catPaths%22%2C%22glutenFree%22%2C%22up1Category%22%2C%22availability%22%2C%22rangedOnline%22%2C%22rangedRetail%22%2C%22australianMade%22%2C%22100RecycledProduct%22%5D&tagFilters=&facetFilters=%5B%5B%22brand%3AMonster%20Energy%22%5D%2C%5B%22categorySeoPaths%3Aworkplace-supplies%2Ftea--coffee-beverages%2Fsoft-drinks%22%5D%5D",
            },
            {
                indexName: "prod-product-wc-bestmatch-personal",
                params: "query=&hitsPerPage=1&maxValuesPerFacet=10&page=0&analyticsTags=%5B%22browse%22%5D&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&clickAnalytics=false&optionalFilters=%5B%22availState%3ANSW%22%5D&sumOrFiltersScores=true&filters=(categorySeoPaths%3A%22workplace-supplies%2Ftea--coffee-beverages%2Fsoft-drinks%22)&ruleContexts=%5B%22workplace-supplies_tea--coffee-beverages_soft-drinks%22%2C%22workplace-supplies%22%2C%22tea--coffee-beverages%22%2C%22soft-drinks%22%2C%22Guest%22%5D&attributesToRetrieve=%5B%5D&attributesToHighlight=%5B%5D&attributesToSnippet=%5B%5D&tagFilters=&analytics=false&facets=brand&facetFilters=%5B%5B%22categorySeoPaths%3Aworkplace-supplies%2Ftea--coffee-beverages%2Fsoft-drinks%22%5D%5D",
            },
            {
                indexName: "prod-product-wc-bestmatch-personal",
                params: "query=&hitsPerPage=1&maxValuesPerFacet=10&page=0&analyticsTags=%5B%22browse%22%5D&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&clickAnalytics=false&optionalFilters=%5B%22availState%3ANSW%22%5D&sumOrFiltersScores=true&filters=(categorySeoPaths%3A%22workplace-supplies%2Ftea--coffee-beverages%2Fsoft-drinks%22)&ruleContexts=%5B%22workplace-supplies_tea--coffee-beverages_soft-drinks%22%2C%22workplace-supplies%22%2C%22tea--coffee-beverages%22%2C%22soft-drinks%22%2C%22Guest%22%5D&attributesToRetrieve=%5B%5D&attributesToHighlight=%5B%5D&attributesToSnippet=%5B%5D&tagFilters=&analytics=false&facets=categorySeoPaths&facetFilters=%5B%5B%22brand%3AMonster%20Energy%22%5D%5D",
            },
        ],
    },
};

export default {
    name: "OfficeWorks",
    ticker: "OFW",

    async retrieve() {
        return (await axios.request(options)).data.results[0].hits
            .filter(
                (result: any) =>
                    result.name.toLowerCase().includes("ml") &&
                    result.unitsPerPack == 1,
            )
            .filter((result: any) => identify(result.name) !== undefined)
            .map(
                (result: any) =>
                    ({
                        drink: <Drink>identify(result.name),
                        price: result.price / 100, // price is in cents
                        volume: si2litre(result.name), // it just works!
                    }) satisfies AggregatedDrink,
            );
    },
} satisfies Aggregator;
