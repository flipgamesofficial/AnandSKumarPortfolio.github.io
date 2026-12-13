using System;
using System.Collections;
using System.IO;
using TMPro;
using UnityEngine;

public class IceCream_Gen : MonoBehaviour
{
    public TextMeshProUGUI totalMade, currentInStore;
    private int _inInventory, _totalMade;
    public Object_Price machineObject, worker;
    public float scale = 2;
    public Animator animator;

    private void Awake()
    {
        if (File.Exists(Application.dataPath + "/SaveFile/savefile.json"))
        {
            string json = File.ReadAllText(Application.dataPath + "/SaveFile/savefile.json");
            SaveObject saveObject = JsonUtility.FromJson<SaveObject>(json);
            _inInventory = saveObject.AmountInStore;
            _totalMade = saveObject.TotalAmountOfIceCream;
            currentInStore.text = "Current In Store: " + _inInventory;
            totalMade.text = "Total Made: " + _totalMade;

            if (saveObject.WorkerStatus == true)
            {
                worker.active = saveObject.WorkerStatus;
                worker.amountOfClicker = saveObject.WorkerNumberClickers;
                worker.price = saveObject.WorkerFinalPrice;
                worker.activeObj = worker.amountOfClicker;
                StartCoroutine(Autocliker(worker));
            }
            
            if (saveObject.MachineStatus == true)
            {
                machineObject.active = saveObject.MachineStatus;
                machineObject.amountOfClicker = saveObject.MachineNumberClickers;
                machineObject.price = saveObject.MachineFinalPrice;
                machineObject.activeObj = machineObject.amountOfClicker;
                StartCoroutine(Autocliker(machineObject));
            }
            
        }
        
    }

    public void MakeIceCream()
    {
        _totalMade++;
        _inInventory++;
        _updateUI();
        animator.SetTrigger("pop");
    }

    
    
    public void Worker()
    {
        if (_inInventory >= worker.price)
        {
            if (worker.active == false)
            {
                worker.activeObj = 1;
                StartCoroutine(Autocliker(worker));
                _updateUI();
            }
            else if (worker.active == true)
            {
                worker.amountOfClicker++;
                worker.amount = worker.amount + worker.amountOfClicker;
                worker.activeObj++;
            }

            _inInventory -= worker.price;
            worker.price *= 4;
            _updateUI();
            Save();
        }
    }

    public void IceCreamMachine()
    {
        if (_inInventory >= machineObject.price)
        {
            if (machineObject.active == false)
            {
                machineObject.activeObj = 1;
                StartCoroutine(Autocliker(machineObject));
                _updateUI();
            }
            else if (machineObject.active == true)
            {
                machineObject.amountOfClicker++;
                machineObject.amount = machineObject.amount + machineObject.amountOfClicker;
                machineObject.activeObj++;
            }

            _inInventory -= machineObject.price;
            machineObject.price *= 4;
            _updateUI();
            Save();
        }
    }

    private IEnumerator Autocliker(Object_Price obj)
    {
        obj.active = true;
        while (true)
        {
            _inInventory += obj.amountOfClicker * obj.amount;
            _totalMade += obj.amountOfClicker * obj.amount;
            _updateUI();
            yield return new WaitForSeconds(obj.interval);
        }
    }
    
    
    private class SaveObject
    {
        public int TotalAmountOfIceCream;
        public int AmountInStore;
        
        public bool WorkerStatus;
        public int WorkerNumberClickers;
        public int WorkerFinalPrice;
        public int ActiveWorker;
        
        public bool MachineStatus;
        public int MachineNumberClickers;
        public int MachineFinalPrice;
        public int ActiveMachine;
    }
    private void _updateUI()
    {
        _inInventory = Mathf.Clamp(_inInventory, 0, _inInventory);
        _totalMade = Mathf.Clamp(_totalMade, 0, _totalMade);
        currentInStore.text = "Current In Store: " + _inInventory;
        totalMade.text = "Total Made: " + _totalMade;
    }
    
    
    public void Save()
    {
        SaveObject save = new SaveObject()
        {
            TotalAmountOfIceCream = _totalMade,
            AmountInStore = _inInventory, 
            
            WorkerStatus = worker.active,
            WorkerNumberClickers = worker.amountOfClicker,
            WorkerFinalPrice = worker.price,
            
            MachineStatus = machineObject.active,
            MachineNumberClickers = machineObject.amountOfClicker,
            MachineFinalPrice = machineObject.price
        };
        string json = JsonUtility.ToJson(save);
        File.WriteAllText(Application.dataPath + "/SaveFile/savefile.json", json);
    }
    private void OnApplicationQuit()
    {
        Save();
    }
}