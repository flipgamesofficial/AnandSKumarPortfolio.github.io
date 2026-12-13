using System;
using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.EventSystems;

public class Object_Price : MonoBehaviour,IPointerEnterHandler, IPointerExitHandler
{
    public int price;
    public float interval;
    public int amountOfClicker, amount;
    public TextMeshProUGUI priceText,activeObjText;
    public bool active;
    public int activeObj;
    private int _previousObj;
    public AnimationCurve startCurve;
    public AnimationCurve endCurve;
    public int scale;
    public TMP_InputField description;

    private void Start()
    {
        description.text = "Add a extra " + gameObject.name + " to your store.\n For a price of " + price +"." + "\n with an amount of " + amount + " per " + gameObject.name + "."; ; ;
    }


    private void Update()
    {
        priceText.text = "Price: " + price;;
        activeObjText.text = "X"+ activeObj;
        
        if (_previousObj != activeObj)
        {
            StartCoroutine(elemntAnimation());
            _previousObj = activeObj;
        }
        
    }
    
    IEnumerator elemntAnimation()
    {
        var textScale = activeObjText.transform.localScale;
        scale *= 2;
        var t = 0f;
        while (t < 1)
        {
            t += Time.deltaTime*2;
            var curvedt = startCurve.Evaluate(t);
            textScale = Vector3.Lerp(textScale, new Vector3(scale,scale,scale), curvedt);
            activeObjText.transform.localScale = textScale;
            yield return null;
        }

        scale /= 2;
        t = 0f;
        while (t < 1)
        {
            t += Time.deltaTime*2;
            var curvedt = endCurve.Evaluate(t);
            textScale = Vector3.Lerp(textScale,new Vector3(scale,scale,scale), curvedt);
            activeObjText.transform.localScale = textScale;
            yield return null;
        }
        yield return null;
    }

    public void OnPointerEnter(PointerEventData eventData)
    {
        description.gameObject.SetActive(true);
    }

    public void OnPointerExit(PointerEventData eventData)
    {
        description.gameObject.SetActive(false);
    }
}
