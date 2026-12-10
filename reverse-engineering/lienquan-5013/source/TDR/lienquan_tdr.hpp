// Recovered TDR memory layout. Not a wire serializer.
#pragma once
#include <cstdint>
#include <cstddef>
namespace lienquan_tdr {
#pragma pack(push, 1)
struct ResDT_LingBaoLotteryColorParamas {
    char ParamaName[256];
    char ParamaValue[11];
};
struct ResDT_LingBaoLotteryColorMatiralPlan {
    char MaterialName[256];
    char MaterialPath[256];
    ::lienquan_tdr::ResDT_LingBaoLotteryColorParamas ColorParamas[7];
};
struct ResLingBaoLotteryColorPlanConf {
    std::uint32_t ID;
    char Icon[256];
    ::lienquan_tdr::ResDT_LingBaoLotteryColorMatiralPlan MatiralPlans[2];
};
struct ResLingBaoAssetTypeUnlockConditionItem {
    std::uint8_t ConditionType;
    std::int32_t Param1;
    std::int32_t Param2;
};
struct ResSacredAnimalAssetType {
    std::uint32_t ID;
    std::uint8_t Type;
    char Name[32];
    std::uint8_t IsShow;
    std::uint32_t IconID;
    std::uint8_t IsSuit;
    std::uint8_t FormType;
    std::uint32_t ConditionCnt; // link: ResSacredAnimalAssetType.ConditionList
    ::lienquan_tdr::ResLingBaoAssetTypeUnlockConditionItem ConditionList[2]; // link: ResSacredAnimalAssetType.ConditionCnt
    char UnlockPromptTextKey[128];
};
struct ResSacredAnimalAssetSuit {
    std::uint32_t ID;
    char Name[32];
    char Desc[256];
    std::uint32_t Icon;
    std::uint8_t Type;
    std::uint32_t AttributeBatchID;
    std::uint8_t Quality;
    std::uint32_t BaseModleID;
    std::uint32_t CustomeModleID;
    std::uint8_t IsShow;
    char LightPerfabPath[256];
    char ScenePerfabPath[256];
    char CoverCDN[256];
    std::uint32_t ParentID;
    std::uint8_t FormType;
    std::uint8_t IsInitGive;
    std::uint8_t IsDefaultWear;
    std::uint32_t ColorPlanID;
    char Ip[256];
    std::uint8_t IsFixedSuit;
    std::uint32_t AwardAnimLvl;
    char ShareTxt[64];
    std::uint8_t IsShowRelationClothes;
    std::uint8_t VideoType;
    std::uint8_t Features[4];
};
struct ResSacredAnimalAssetAction {
    std::uint32_t ID;
    char Name[32];
    char Desc[256];
    std::uint32_t Icon;
    std::uint8_t Type;
    std::uint8_t SubType;
    std::uint8_t Quality;
    char AgePath[256];
    char ClipNames[256];
    std::uint32_t ActionID;
    std::uint8_t IsShow;
};
struct ResSacredAnimalSuitPart {
    std::uint32_t ID;
    std::uint32_t PartID[13];
    std::uint32_t FullBodyID;
};
struct ResSacredAnimalPartInfo {
    std::uint32_t ID;
    char Name[32];
    std::uint8_t Type;
    std::uint8_t SubType;
    char PartDetail[256];
    char PartPath[256];
    char BattlePartPath[256];
    char SlotsInfoSlotName[256];
    std::uint8_t SlotsInfoSlotType;
    char PartAnimationConfigPath[256];
    char GameShowAnimationRepaceName[256];
    char GameShowAnimationRepacePath[256];
    std::uint8_t GameShowAnimationRepaceIndex;
    char ThreeCShowAnimationRepaceName[256];
    char ThreeCAnimationRepacePath[256];
    std::uint8_t ThreeCAnimationRepaceIndex;
    char StyleName[32];
    std::uint32_t ColorPlanID;
    std::uint32_t BattleColorPlanID;
    char FaceTexPath1[256];
    char FaceTexPath2[256];
    char CustomeAnimationConfigRepacePath[256];
    std::uint32_t ParentID;
    std::uint8_t FormType;
    std::uint8_t IsDisplay;
    std::uint8_t IsFixedSuitPart;
    std::uint8_t Quality;
    std::uint32_t Icon;
    char Ip[256];
    std::uint32_t CustomMutexType;
    std::uint32_t AwardAnimLvl;
    char ShareTxt[64];
    std::uint8_t IsDefault;
    std::uint8_t VideoType;
    std::uint8_t IsGlobalColor;
    std::uint8_t IsPackaged;
    char PackagedPartPath[256];
};
struct ResLingBaoDefaultPartInfo {
    std::uint8_t ShapeType;
    std::uint32_t SuitID;
};
struct ResLingBaoPartCustomMutex {
    std::uint32_t ID;
    std::uint32_t MutexIDLeft;
    std::uint32_t MutexIDRight;
};
struct ResLingBaoFacePart {
    std::uint8_t ID;
    std::uint32_t FacePartID;
    std::uint32_t EmotionPartID;
    char Name[128];
};
struct CSPkgHead {
    std::uint32_t MsgID; // selector: CSPkg.PkgData
    std::int32_t Version;
    std::uint32_t SvrPkgSeq;
    std::uint32_t Reserve;
};
struct CSPKG_ACNT_HERO_WIN_RATE_REQ {
    std::int32_t Reserved;
};
union ArgDataValue {
    std::int32_t IntValue; // select: [0, 0]
    char StringValue[64]; // select: [3, 3]
    std::uint32_t TimeStamp; // select: [4, 4]
    std::uint32_t Grade; // select: [5, 5]
};
struct ArgData {
    std::uint8_t Type; // selector: ArgData.Value
    ::lienquan_tdr::ArgDataValue Value; // selector: ArgData.Type
};
struct ArgList {
    std::uint8_t Num; // link: ArgList.Args
    ::lienquan_tdr::ArgData Args[5]; // link: ArgList.Num
};
struct ResultInfo {
    std::int32_t ResultId;
    ::lienquan_tdr::ArgList Args;
};
struct COMDT_HERO_WIN_RATE_INFO {
    std::uint32_t HeroID;
    std::uint32_t STDWinNum;
    std::uint32_t STDLoseNum;
    std::uint32_t LadderWinNum;
    std::uint32_t LadderLoseNum;
    std::uint32_t MasterWinNum;
    std::uint32_t MasterLoseNum;
    std::uint32_t STDGoldNum;
    std::uint32_t STDSilverNum;
    std::uint32_t LadderGoldNum;
    std::uint32_t LadderSilverNum;
    std::uint32_t MasterGoldNum;
    std::uint32_t MasterSilverNum;
    std::uint32_t STDMvpNum;
    std::uint32_t STDColorNum;
    std::uint32_t LadderColorNum;
    std::uint32_t MasterColorNum;
};
struct COMDT_HERO_WIN_RATE_LIST {
    std::uint32_t WinRateNum; // link: COMDT_HERO_WIN_RATE_LIST.WinRateList
    ::lienquan_tdr::COMDT_HERO_WIN_RATE_INFO WinRateList[200]; // link: COMDT_HERO_WIN_RATE_LIST.WinRateNum
};
struct SCPKG_ACNT_HERO_WIN_RATE_RSP {
    ::lienquan_tdr::ResultInfo Result;
    ::lienquan_tdr::COMDT_HERO_WIN_RATE_LIST HeroWinRateList;
};
struct CSPKG_ALICE_RECOMMEND_BUY_REQ {
    std::uint32_t ShopType;
    std::uint32_t ItemType;
    std::uint32_t ItemID;
    std::uint32_t ItemCnt;
    std::uint32_t Discount;
    std::uint32_t RecommendRuleID;
    std::uint32_t CoinType;
};
struct SCPKG_ALICE_RECOMMEND_BUY_RSP {
    ::lienquan_tdr::ResultInfo ResultInfo;
    std::uint32_t ShopType;
    std::uint32_t ItemType;
    std::uint32_t ItemID;
    std::uint32_t ItemCnt;
    std::uint32_t Discount;
    std::uint32_t RecommendRuleID;
};
struct CSPKG_LINGBAO_CHG_NAME_REQ {
    char Name[64];
};
struct SCPKG_LINGBAO_CHG_NAME_RSP {
    ::lienquan_tdr::ResultInfo Result;
    char Name[64];
    std::uint32_t LastChgNameTime;
};
struct COMDT_DIMENSION_ROLE_INFO {
    std::uint8_t Gender;
    std::uint8_t SkinColorID;
};
struct CSPKG_CREATE_DIMENSION_MAP_ROLE_REQ {
    ::lienquan_tdr::COMDT_DIMENSION_ROLE_INFO RoleInfo;
};
struct CSDT_DIMENSION_MAP_ROLE_INFO {
    std::uint8_t HasRole;
    ::lienquan_tdr::COMDT_DIMENSION_ROLE_INFO RoleInfo;
};
struct SCPKG_CREATE_DIMENSION_MAP_ROLE_RSP {
    ::lienquan_tdr::ResultInfo Result;
    ::lienquan_tdr::CSDT_DIMENSION_MAP_ROLE_INFO DimensionMapInfo;
};
struct CSPKG_DIMENSION_CHG_GENDER_REQ {
    std::uint8_t Gender;
    std::uint8_t SkinColorID;
};
struct SCPKG_DIMENSION_CHG_GENDER_RSP {
    ::lienquan_tdr::ResultInfo Result;
};
union CSPkgBody {
    ::lienquan_tdr::CSPKG_ACNT_HERO_WIN_RATE_REQ AcntHeroWinRateReq; // select: [1839, 1839]
    ::lienquan_tdr::SCPKG_ACNT_HERO_WIN_RATE_RSP AcntHeroWinRateRsp; // select: [1840, 1840]
    ::lienquan_tdr::CSPKG_ALICE_RECOMMEND_BUY_REQ AliceRecommendBuyReq; // select: [7400, 7400]
    ::lienquan_tdr::SCPKG_ALICE_RECOMMEND_BUY_RSP AliceRecommendBuyRsp; // select: [7401, 7401]
    ::lienquan_tdr::CSPKG_LINGBAO_CHG_NAME_REQ LingBaoChgNameReq; // select: [22561, 22561]
    ::lienquan_tdr::SCPKG_LINGBAO_CHG_NAME_RSP LingBaoChgNameRsp; // select: [22562, 22562]
    ::lienquan_tdr::CSPKG_DIMENSION_CHG_GENDER_REQ DimensionChgGenderReq; // select: [22902, 22902]
    ::lienquan_tdr::SCPKG_DIMENSION_CHG_GENDER_RSP DimensionChgGenderRsp; // select: [22903, 22903]
    ::lienquan_tdr::CSPKG_CREATE_DIMENSION_MAP_ROLE_REQ CreateDimensionMapRoleReq; // select: [22920, 22920]
    ::lienquan_tdr::SCPKG_CREATE_DIMENSION_MAP_ROLE_RSP CreateDimensionMapRoleRsp; // select: [22921, 22921]
};
struct CSPkg {
    ::lienquan_tdr::CSPkgHead PkgHead;
    ::lienquan_tdr::CSPkgBody PkgData; // selector: CSPkgHead.MsgID
};
#pragma pack(pop)
static_assert(offsetof(ResDT_LingBaoLotteryColorParamas, ParamaName) == 0);
static_assert(offsetof(ResDT_LingBaoLotteryColorParamas, ParamaValue) == 256);
static_assert(sizeof(ResDT_LingBaoLotteryColorParamas) == 267);
static_assert(offsetof(ResDT_LingBaoLotteryColorMatiralPlan, MaterialName) == 0);
static_assert(offsetof(ResDT_LingBaoLotteryColorMatiralPlan, MaterialPath) == 256);
static_assert(offsetof(ResDT_LingBaoLotteryColorMatiralPlan, ColorParamas) == 512);
static_assert(sizeof(ResDT_LingBaoLotteryColorMatiralPlan) == 2381);
static_assert(offsetof(ResLingBaoLotteryColorPlanConf, ID) == 0);
static_assert(offsetof(ResLingBaoLotteryColorPlanConf, Icon) == 4);
static_assert(offsetof(ResLingBaoLotteryColorPlanConf, MatiralPlans) == 260);
static_assert(sizeof(ResLingBaoLotteryColorPlanConf) == 5022);
static_assert(offsetof(ResLingBaoAssetTypeUnlockConditionItem, ConditionType) == 0);
static_assert(offsetof(ResLingBaoAssetTypeUnlockConditionItem, Param1) == 1);
static_assert(offsetof(ResLingBaoAssetTypeUnlockConditionItem, Param2) == 5);
static_assert(sizeof(ResLingBaoAssetTypeUnlockConditionItem) == 9);
static_assert(offsetof(ResSacredAnimalAssetType, ID) == 0);
static_assert(offsetof(ResSacredAnimalAssetType, Type) == 4);
static_assert(offsetof(ResSacredAnimalAssetType, Name) == 5);
static_assert(offsetof(ResSacredAnimalAssetType, IsShow) == 37);
static_assert(offsetof(ResSacredAnimalAssetType, IconID) == 38);
static_assert(offsetof(ResSacredAnimalAssetType, IsSuit) == 42);
static_assert(offsetof(ResSacredAnimalAssetType, FormType) == 43);
static_assert(offsetof(ResSacredAnimalAssetType, ConditionCnt) == 44);
static_assert(offsetof(ResSacredAnimalAssetType, ConditionList) == 48);
static_assert(offsetof(ResSacredAnimalAssetType, UnlockPromptTextKey) == 66);
static_assert(sizeof(ResSacredAnimalAssetType) == 194);
static_assert(offsetof(ResSacredAnimalAssetSuit, ID) == 0);
static_assert(offsetof(ResSacredAnimalAssetSuit, Name) == 4);
static_assert(offsetof(ResSacredAnimalAssetSuit, Desc) == 36);
static_assert(offsetof(ResSacredAnimalAssetSuit, Icon) == 292);
static_assert(offsetof(ResSacredAnimalAssetSuit, Type) == 296);
static_assert(offsetof(ResSacredAnimalAssetSuit, AttributeBatchID) == 297);
static_assert(offsetof(ResSacredAnimalAssetSuit, Quality) == 301);
static_assert(offsetof(ResSacredAnimalAssetSuit, BaseModleID) == 302);
static_assert(offsetof(ResSacredAnimalAssetSuit, CustomeModleID) == 306);
static_assert(offsetof(ResSacredAnimalAssetSuit, IsShow) == 310);
static_assert(offsetof(ResSacredAnimalAssetSuit, LightPerfabPath) == 311);
static_assert(offsetof(ResSacredAnimalAssetSuit, ScenePerfabPath) == 567);
static_assert(offsetof(ResSacredAnimalAssetSuit, CoverCDN) == 823);
static_assert(offsetof(ResSacredAnimalAssetSuit, ParentID) == 1079);
static_assert(offsetof(ResSacredAnimalAssetSuit, FormType) == 1083);
static_assert(offsetof(ResSacredAnimalAssetSuit, IsInitGive) == 1084);
static_assert(offsetof(ResSacredAnimalAssetSuit, IsDefaultWear) == 1085);
static_assert(offsetof(ResSacredAnimalAssetSuit, ColorPlanID) == 1086);
static_assert(offsetof(ResSacredAnimalAssetSuit, Ip) == 1090);
static_assert(offsetof(ResSacredAnimalAssetSuit, IsFixedSuit) == 1346);
static_assert(offsetof(ResSacredAnimalAssetSuit, AwardAnimLvl) == 1347);
static_assert(offsetof(ResSacredAnimalAssetSuit, ShareTxt) == 1351);
static_assert(offsetof(ResSacredAnimalAssetSuit, IsShowRelationClothes) == 1415);
static_assert(offsetof(ResSacredAnimalAssetSuit, VideoType) == 1416);
static_assert(offsetof(ResSacredAnimalAssetSuit, Features) == 1417);
static_assert(sizeof(ResSacredAnimalAssetSuit) == 1421);
static_assert(offsetof(ResSacredAnimalAssetAction, ID) == 0);
static_assert(offsetof(ResSacredAnimalAssetAction, Name) == 4);
static_assert(offsetof(ResSacredAnimalAssetAction, Desc) == 36);
static_assert(offsetof(ResSacredAnimalAssetAction, Icon) == 292);
static_assert(offsetof(ResSacredAnimalAssetAction, Type) == 296);
static_assert(offsetof(ResSacredAnimalAssetAction, SubType) == 297);
static_assert(offsetof(ResSacredAnimalAssetAction, Quality) == 298);
static_assert(offsetof(ResSacredAnimalAssetAction, AgePath) == 299);
static_assert(offsetof(ResSacredAnimalAssetAction, ClipNames) == 555);
static_assert(offsetof(ResSacredAnimalAssetAction, ActionID) == 811);
static_assert(offsetof(ResSacredAnimalAssetAction, IsShow) == 815);
static_assert(sizeof(ResSacredAnimalAssetAction) == 816);
static_assert(offsetof(ResSacredAnimalSuitPart, ID) == 0);
static_assert(offsetof(ResSacredAnimalSuitPart, PartID) == 4);
static_assert(offsetof(ResSacredAnimalSuitPart, FullBodyID) == 56);
static_assert(sizeof(ResSacredAnimalSuitPart) == 60);
static_assert(offsetof(ResSacredAnimalPartInfo, ID) == 0);
static_assert(offsetof(ResSacredAnimalPartInfo, Name) == 4);
static_assert(offsetof(ResSacredAnimalPartInfo, Type) == 36);
static_assert(offsetof(ResSacredAnimalPartInfo, SubType) == 37);
static_assert(offsetof(ResSacredAnimalPartInfo, PartDetail) == 38);
static_assert(offsetof(ResSacredAnimalPartInfo, PartPath) == 294);
static_assert(offsetof(ResSacredAnimalPartInfo, BattlePartPath) == 550);
static_assert(offsetof(ResSacredAnimalPartInfo, SlotsInfoSlotName) == 806);
static_assert(offsetof(ResSacredAnimalPartInfo, SlotsInfoSlotType) == 1062);
static_assert(offsetof(ResSacredAnimalPartInfo, PartAnimationConfigPath) == 1063);
static_assert(offsetof(ResSacredAnimalPartInfo, GameShowAnimationRepaceName) == 1319);
static_assert(offsetof(ResSacredAnimalPartInfo, GameShowAnimationRepacePath) == 1575);
static_assert(offsetof(ResSacredAnimalPartInfo, GameShowAnimationRepaceIndex) == 1831);
static_assert(offsetof(ResSacredAnimalPartInfo, ThreeCShowAnimationRepaceName) == 1832);
static_assert(offsetof(ResSacredAnimalPartInfo, ThreeCAnimationRepacePath) == 2088);
static_assert(offsetof(ResSacredAnimalPartInfo, ThreeCAnimationRepaceIndex) == 2344);
static_assert(offsetof(ResSacredAnimalPartInfo, StyleName) == 2345);
static_assert(offsetof(ResSacredAnimalPartInfo, ColorPlanID) == 2377);
static_assert(offsetof(ResSacredAnimalPartInfo, BattleColorPlanID) == 2381);
static_assert(offsetof(ResSacredAnimalPartInfo, FaceTexPath1) == 2385);
static_assert(offsetof(ResSacredAnimalPartInfo, FaceTexPath2) == 2641);
static_assert(offsetof(ResSacredAnimalPartInfo, CustomeAnimationConfigRepacePath) == 2897);
static_assert(offsetof(ResSacredAnimalPartInfo, ParentID) == 3153);
static_assert(offsetof(ResSacredAnimalPartInfo, FormType) == 3157);
static_assert(offsetof(ResSacredAnimalPartInfo, IsDisplay) == 3158);
static_assert(offsetof(ResSacredAnimalPartInfo, IsFixedSuitPart) == 3159);
static_assert(offsetof(ResSacredAnimalPartInfo, Quality) == 3160);
static_assert(offsetof(ResSacredAnimalPartInfo, Icon) == 3161);
static_assert(offsetof(ResSacredAnimalPartInfo, Ip) == 3165);
static_assert(offsetof(ResSacredAnimalPartInfo, CustomMutexType) == 3421);
static_assert(offsetof(ResSacredAnimalPartInfo, AwardAnimLvl) == 3425);
static_assert(offsetof(ResSacredAnimalPartInfo, ShareTxt) == 3429);
static_assert(offsetof(ResSacredAnimalPartInfo, IsDefault) == 3493);
static_assert(offsetof(ResSacredAnimalPartInfo, VideoType) == 3494);
static_assert(offsetof(ResSacredAnimalPartInfo, IsGlobalColor) == 3495);
static_assert(offsetof(ResSacredAnimalPartInfo, IsPackaged) == 3496);
static_assert(offsetof(ResSacredAnimalPartInfo, PackagedPartPath) == 3497);
static_assert(sizeof(ResSacredAnimalPartInfo) == 3753);
static_assert(offsetof(ResLingBaoDefaultPartInfo, ShapeType) == 0);
static_assert(offsetof(ResLingBaoDefaultPartInfo, SuitID) == 1);
static_assert(sizeof(ResLingBaoDefaultPartInfo) == 5);
static_assert(offsetof(ResLingBaoPartCustomMutex, ID) == 0);
static_assert(offsetof(ResLingBaoPartCustomMutex, MutexIDLeft) == 4);
static_assert(offsetof(ResLingBaoPartCustomMutex, MutexIDRight) == 8);
static_assert(sizeof(ResLingBaoPartCustomMutex) == 12);
static_assert(offsetof(ResLingBaoFacePart, ID) == 0);
static_assert(offsetof(ResLingBaoFacePart, FacePartID) == 1);
static_assert(offsetof(ResLingBaoFacePart, EmotionPartID) == 5);
static_assert(offsetof(ResLingBaoFacePart, Name) == 9);
static_assert(sizeof(ResLingBaoFacePart) == 137);
static_assert(offsetof(CSPkgHead, MsgID) == 0);
static_assert(offsetof(CSPkgHead, Version) == 4);
static_assert(offsetof(CSPkgHead, SvrPkgSeq) == 8);
static_assert(offsetof(CSPkgHead, Reserve) == 12);
static_assert(sizeof(CSPkgHead) == 16);
static_assert(offsetof(CSPKG_ACNT_HERO_WIN_RATE_REQ, Reserved) == 0);
static_assert(sizeof(CSPKG_ACNT_HERO_WIN_RATE_REQ) == 4);
static_assert(offsetof(ArgDataValue, IntValue) == 0);
static_assert(offsetof(ArgDataValue, StringValue) == 0);
static_assert(offsetof(ArgDataValue, TimeStamp) == 0);
static_assert(offsetof(ArgDataValue, Grade) == 0);
static_assert(sizeof(ArgDataValue) == 64);
static_assert(offsetof(ArgData, Type) == 0);
static_assert(offsetof(ArgData, Value) == 1);
static_assert(sizeof(ArgData) == 65);
static_assert(offsetof(ArgList, Num) == 0);
static_assert(offsetof(ArgList, Args) == 1);
static_assert(sizeof(ArgList) == 326);
static_assert(offsetof(ResultInfo, ResultId) == 0);
static_assert(offsetof(ResultInfo, Args) == 4);
static_assert(sizeof(ResultInfo) == 330);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, HeroID) == 0);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDWinNum) == 4);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDLoseNum) == 8);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, LadderWinNum) == 12);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, LadderLoseNum) == 16);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, MasterWinNum) == 20);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, MasterLoseNum) == 24);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDGoldNum) == 28);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDSilverNum) == 32);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, LadderGoldNum) == 36);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, LadderSilverNum) == 40);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, MasterGoldNum) == 44);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, MasterSilverNum) == 48);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDMvpNum) == 52);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, STDColorNum) == 56);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, LadderColorNum) == 60);
static_assert(offsetof(COMDT_HERO_WIN_RATE_INFO, MasterColorNum) == 64);
static_assert(sizeof(COMDT_HERO_WIN_RATE_INFO) == 68);
static_assert(offsetof(COMDT_HERO_WIN_RATE_LIST, WinRateNum) == 0);
static_assert(offsetof(COMDT_HERO_WIN_RATE_LIST, WinRateList) == 4);
static_assert(sizeof(COMDT_HERO_WIN_RATE_LIST) == 13604);
static_assert(offsetof(SCPKG_ACNT_HERO_WIN_RATE_RSP, Result) == 0);
static_assert(offsetof(SCPKG_ACNT_HERO_WIN_RATE_RSP, HeroWinRateList) == 330);
static_assert(sizeof(SCPKG_ACNT_HERO_WIN_RATE_RSP) == 13934);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, ShopType) == 0);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, ItemType) == 4);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, ItemID) == 8);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, ItemCnt) == 12);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, Discount) == 16);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, RecommendRuleID) == 20);
static_assert(offsetof(CSPKG_ALICE_RECOMMEND_BUY_REQ, CoinType) == 24);
static_assert(sizeof(CSPKG_ALICE_RECOMMEND_BUY_REQ) == 28);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, ResultInfo) == 0);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, ShopType) == 330);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, ItemType) == 334);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, ItemID) == 338);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, ItemCnt) == 342);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, Discount) == 346);
static_assert(offsetof(SCPKG_ALICE_RECOMMEND_BUY_RSP, RecommendRuleID) == 350);
static_assert(sizeof(SCPKG_ALICE_RECOMMEND_BUY_RSP) == 354);
static_assert(offsetof(CSPKG_LINGBAO_CHG_NAME_REQ, Name) == 0);
static_assert(sizeof(CSPKG_LINGBAO_CHG_NAME_REQ) == 64);
static_assert(offsetof(SCPKG_LINGBAO_CHG_NAME_RSP, Result) == 0);
static_assert(offsetof(SCPKG_LINGBAO_CHG_NAME_RSP, Name) == 330);
static_assert(offsetof(SCPKG_LINGBAO_CHG_NAME_RSP, LastChgNameTime) == 394);
static_assert(sizeof(SCPKG_LINGBAO_CHG_NAME_RSP) == 398);
static_assert(offsetof(COMDT_DIMENSION_ROLE_INFO, Gender) == 0);
static_assert(offsetof(COMDT_DIMENSION_ROLE_INFO, SkinColorID) == 1);
static_assert(sizeof(COMDT_DIMENSION_ROLE_INFO) == 2);
static_assert(offsetof(CSPKG_CREATE_DIMENSION_MAP_ROLE_REQ, RoleInfo) == 0);
static_assert(sizeof(CSPKG_CREATE_DIMENSION_MAP_ROLE_REQ) == 2);
static_assert(offsetof(CSDT_DIMENSION_MAP_ROLE_INFO, HasRole) == 0);
static_assert(offsetof(CSDT_DIMENSION_MAP_ROLE_INFO, RoleInfo) == 1);
static_assert(sizeof(CSDT_DIMENSION_MAP_ROLE_INFO) == 3);
static_assert(offsetof(SCPKG_CREATE_DIMENSION_MAP_ROLE_RSP, Result) == 0);
static_assert(offsetof(SCPKG_CREATE_DIMENSION_MAP_ROLE_RSP, DimensionMapInfo) == 330);
static_assert(sizeof(SCPKG_CREATE_DIMENSION_MAP_ROLE_RSP) == 333);
static_assert(offsetof(CSPKG_DIMENSION_CHG_GENDER_REQ, Gender) == 0);
static_assert(offsetof(CSPKG_DIMENSION_CHG_GENDER_REQ, SkinColorID) == 1);
static_assert(sizeof(CSPKG_DIMENSION_CHG_GENDER_REQ) == 2);
static_assert(offsetof(SCPKG_DIMENSION_CHG_GENDER_RSP, Result) == 0);
static_assert(sizeof(SCPKG_DIMENSION_CHG_GENDER_RSP) == 330);
static_assert(offsetof(CSPkgBody, AcntHeroWinRateReq) == 0);
static_assert(offsetof(CSPkgBody, AcntHeroWinRateRsp) == 0);
static_assert(offsetof(CSPkgBody, AliceRecommendBuyReq) == 0);
static_assert(offsetof(CSPkgBody, AliceRecommendBuyRsp) == 0);
static_assert(offsetof(CSPkgBody, LingBaoChgNameReq) == 0);
static_assert(offsetof(CSPkgBody, LingBaoChgNameRsp) == 0);
static_assert(offsetof(CSPkgBody, DimensionChgGenderReq) == 0);
static_assert(offsetof(CSPkgBody, DimensionChgGenderRsp) == 0);
static_assert(offsetof(CSPkgBody, CreateDimensionMapRoleReq) == 0);
static_assert(offsetof(CSPkgBody, CreateDimensionMapRoleRsp) == 0);
static_assert(sizeof(CSPkgBody) == 13934);
static_assert(offsetof(CSPkg, PkgHead) == 0);
static_assert(offsetof(CSPkg, PkgData) == 16);
static_assert(sizeof(CSPkg) == 13950);
} // namespace lienquan_tdr
