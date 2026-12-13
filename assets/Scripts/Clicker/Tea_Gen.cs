using System;
using TMPro;
using UnityEngine;

public class Tea_Gen : MonoBehaviour
{
    public TextMeshProUGUI totalMade, currentPrice, currentInStore;
    private int _tea;
    private double _price;
    public int sellRate;

    private void Start()
    {
        _tea = 500;
        _price = 0.1;
        totalMade.text = "Total Made: " + _tea;
        currentPrice.text = "Current price: " + _price;
    }

    private void Update()
    {
        if (_tea != 0)
        {
            currentInStore.text = "In Store: " + _tea;
            totalMade.text = "Total Made: " + _tea;
            _tea -= sellRate;
        }
    }

    public void MakeLemonade()
    {
        totalMade.text = "Total Made: " + _tea++;
    }

    public void MakePriceHigher()
    {
        _price += 0.1f;
        _price = Math.Round(_price,3);
        currentPrice.text = "Current price: " + _price;
    }

    public void MakePriceLower()
    {
        _price -= 0.1f;
        _price = Math.Round(_price,3);
        currentPrice.text = "Current price: " + _price;
    }
}
