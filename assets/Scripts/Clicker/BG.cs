using System;
using UnityEngine;
using UnityEngine.UI;

public class BG : MonoBehaviour
{
    private RawImage image;
    public float speed;

    private void Start()
    {
        image = GetComponent<RawImage>();
    }

    private void Update()
    {
        var xvalue = image.uvRect.x;
        xvalue += Time.deltaTime*speed;
        image.uvRect=new Rect(xvalue, image.uvRect.y, image.uvRect.width, image.uvRect.height);
    }
}
