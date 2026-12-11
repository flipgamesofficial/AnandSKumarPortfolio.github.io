using System;
using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using TMPro;
using UnityEngine;
using UnityEngine.Events;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class Shop_UI : MonoBehaviour
{
    public enum CurrentState
    {
        None,
        Cosmetic,
        Customization
    }
    public CurrentState currentCategory;
    
    public enum CurrentSubType
    {
        None,
        Hat,
        Belt,
        Sunglass
    }
    public CurrentSubType currentSubType;
    
    private GameObject _previousTab;
    private GameObject _previousSubTab;
    

    [SerializeField] private GameObject player;
    [Header("UPGRADES")]
    private List<ItemScripableObjectBase> _hatUpgrades;
    private List<ItemScripableObjectBase> _sunglassUpgrades;
    private List<ItemScripableObjectBase> _beltUpgrades;
    private List<ItemScripableObjectBase> _boneUpgrades;

    [Header("Child Components")]
    [SerializeField] private GameObject hatComponent;
    [SerializeField] private GameObject sunglassComponent;
    [SerializeField] private GameObject beltComponent;
    [SerializeField] private GameObject boneComponent;
    private string _prefabPath;
    private PlayerCustomData _playerCustomData;

    private ItemScripableObjectBase _currentItem, _previousItem;
    private string _currentType;
    private void Start()
    {
        _playerCustomData = player.GetComponent<PlayerCustomData>();
        _hatUpgrades = GameCosmetics.Instance.hatUpgrades;
        _beltUpgrades = GameCosmetics.Instance.beltUpgrades;
        _boneUpgrades = GameCosmetics.Instance.boneUpgrades;
        _sunglassUpgrades = GameCosmetics.Instance.sunglassUpgrades;
        PutData(_hatUpgrades,hatComponent);
        PutData(_sunglassUpgrades,sunglassComponent);
        PutData(_beltUpgrades,beltComponent);
        PutData(_boneUpgrades,boneComponent);
    }

    private void PutData(List<ItemScripableObjectBase> item, GameObject parent)
    {
        if(item == null)return;
        
        for (int i = 0; i < item.Count; i++)
        {
            var currentTile = parent.transform.GetChild(i);
            var currentObject = item[i];
            currentTile.GetComponent<Image>().sprite = currentObject.itemSprite;
            currentTile.Find("ItemName").GetComponent<TextMeshProUGUI>().text = currentObject.itemName;
            currentTile.Find("Price").GetComponent<TextMeshProUGUI>().text = currentObject.itemPrice.ToString();
            currentTile.GetComponentInChildren<Button>().onClick.AddListener(AttachObject(currentObject.itemPrefab,item[i]));
            currentObject.equipped = false;
        } 
    }
    
    private Coroutine _fadeCoroutine; 
    public void ActivateCosmeticTab(GameObject cosmeticTab)
    {
        if(_previousTab != null)_previousTab.SetActive(false);
        _previousTab = cosmeticTab;
        cosmeticTab.SetActive(true);
        currentCategory = CurrentState.Cosmetic;
        StartCoroutine(FadeIn(cosmeticTab));
    }

    public void ActivateSubTab(GameObject subTab)
    {
        if(_previousSubTab != null)_previousSubTab.SetActive(false);
        _previousSubTab = subTab;
        subTab.SetActive(true);
        StartCoroutine(FadeIn(subTab.transform.GetChild(0).transform.GetChild(0).gameObject));
    }

    IEnumerator FadeIn(GameObject tab)
    {
        yield return null;
        for (int i = 0; i < tab.transform.childCount; i++)
        {
            var color = tab.transform.GetChild(i).gameObject.GetComponent<Image>();
            color.DOFade(0, 0);
            color.DOFade(1f, 2f);
            yield return null;
        }
    }
    
    public UnityAction AttachObject(GameObject item,ItemScripableObjectBase itemScript)
    {
        return ()=>
        {
            _currentItem = itemScript;
            
            if (!itemScript.purchased)
            {
                if(GameManager.Instance.currentCoins < itemScript.itemPrice)return;
                GameManager.Instance.currentCoins -= itemScript.itemPrice;
                itemScript.purchased = true;
            }
            
            if (item == null)
            {
                foreach (Transform child in BoneSelector().transform) child.gameObject.SetActive(false);
                TurnOffBool();
                return;
            }
            else
            {
                var target = BoneSelector().transform.Find(item.name);
                foreach (Transform child in BoneSelector().transform) child.gameObject.SetActive(false);
                if (target != null)
                {
                   if(_previousItem != null && _currentType == currentSubType.ToString()) _previousItem.equipped = false;
                   if(_currentType==currentSubType.ToString())_previousItem.equipped = false;
                    target.gameObject.SetActive(false);
                }
            }
            
            var bone = BoneSelector();
            StartCoroutine(ObjectInstantiation(item, bone));
        };
    }
    
    private IEnumerator ObjectInstantiation(GameObject item, GameObject bone)
    {
        if (item == null||BoneSelector().transform.childCount!=0)
        {
            if(BoneSelector().transform.childCount==0)yield break;
        }

        for (int i = 0; i < BoneSelector().transform.childCount; i++)
        {
            var childObject = BoneSelector().transform.GetChild(i);
            var id = item.gameObject.name;
            if (childObject.gameObject.name == id)
            {
                childObject.gameObject.SetActive(true);
                _currentItem.equipped = true;
                _currentType = currentSubType.ToString();
                _previousItem = _currentItem;
                break;
            };
            yield return null; 
        }
        yield return null; 
    }

    public void TurnOffBool()
    {
        switch (currentSubType)
        {
            case CurrentSubType.Hat:
                foreach (var item in GameCosmetics.Instance.hatUpgrades) item.equipped = false;
                break;
            case CurrentSubType.Sunglass:
                foreach (var item in GameCosmetics.Instance.sunglassUpgrades) item.equipped = false;
                break;
            case CurrentSubType.Belt:
                foreach (var item in GameCosmetics.Instance.beltUpgrades) item.equipped = false;
                break;
            default:
                break;
        }
    }
    
    public void CurrentSubTypeSelector(string subType)
    {
        Enum.TryParse(subType, out CurrentSubType inputString);

        switch (inputString)
        {
            case CurrentSubType.Belt:
                currentSubType = CurrentSubType.Belt;
                break;
            case CurrentSubType.Sunglass:
                currentSubType = CurrentSubType.Sunglass;
                break;
            case CurrentSubType.Hat:
                currentSubType = CurrentSubType.Hat;
                break;
            default:
                break;
        }
    }

    private GameObject BoneSelector()
    {
        switch (currentSubType)
        {
            case CurrentSubType.Belt:
                return player.GetComponent<PlayerAttachmentPoints>().beltPoint;
            case CurrentSubType.Sunglass:
                return player.GetComponent<PlayerAttachmentPoints>().sunglassPoint;
            case CurrentSubType.Hat:
                return player.GetComponent<PlayerAttachmentPoints>().hatPoint;
            default:
                return null;
        }
    }

    public void Save()
    {
        SceneManager.LoadScene(0);
    }
}
