using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class BG_Spawn : MonoBehaviour
{
    public GameObject heightRef;
    public int initialSpawnNum;
    private float _offset;
    private Vector3 _pos;
    public List<GameObject> bgPrefabs = new List<GameObject>();
    public GameObject fogPrefab;
    public GameObject godRay;
    public GameObject atmosphereParticle;
    public GameObject bgTreeBase;
    private int _k =0;
    private List<GameObject> _godRays = new List<GameObject>();
    private List<GameObject> _partcileSystems = new List<GameObject>();
    public GameObject bgCollection;
    
    private void Start()
    {
        var pos  = Camera.main.transform.position;
        var screensize = Camera.main.ScreenToWorldPoint(new Vector3(Screen.width, Screen.height, Camera.main.transform.position.z));
        pos.x = screensize.x+15;
        pos.z = 0;
        var instance = Instantiate(godRay,bgCollection.transform);
        instance.transform.position = pos;
        _godRays.Add(instance);
        partcleInstance(pos);
        
        var g = bgPrefabs[0].transform.GetChild(1);
        _offset = g.GetComponent<Renderer>().bounds.extents.y;
        _pos = new Vector3(0, 0 - _offset*2, 7);
        for (int i = 0; i < initialSpawnNum; i++) 
        {
            var obj = Instantiate(bgPrefabs[i% bgPrefabs.Count],_pos,Quaternion.identity);
            obj.name = "BG_" + i;
            obj.transform.SetParent(gameObject.transform); 
            _pos.y +=  _offset; 
        }
        
        //Fog addition
        var startPosition = new Vector3(0, 0, -10f);
        var endPosition = new Vector3(0, 0, 12f);
        var t = 0f;
        for (int i = 0; i < 4; i++)
        {
            Vector3 fogPos = Vector3.Lerp(startPosition, endPosition, t);
            var fog =Instantiate(fogPrefab, fogPos, Quaternion.identity,Camera.main.transform);
            t += .25f;
        }
        
        ResetSubscription();
    }

    private void ResetSubscription()
    {
        foreach (Transform child in transform)
        {
            var bg = child.GetComponent<BG_Set>();
            bg.positionChanged -= PositionGoingUp;
            bg.positionChanged -= PositionGoingDown;
            _k++;
            if (_k >= 19)
            {
                var pos  = Camera.main.transform.position;
                var screensize = Camera.main.ScreenToWorldPoint(new Vector3(Screen.width, Screen.height, Camera.main.transform.position.z));
                
                var seed = UnityEngine.Random.Range(0,2);
                switch (seed)
                {
                    case 0:
                        pos.x = screensize.x+8;
                        partcleInstance(pos);
                        break;
                    case 1:
                        pos.x = -screensize.x-8;
                        break;
                }
                
                pos.z = 0;
                pos.y += _offset+15;
                var instance = Instantiate(godRay,bgCollection.transform);
                instance.transform.position = pos;
                _godRays.Add(instance);
                _k = 0;
            }
        }
        gameObject.transform.GetChild(0).GetComponent<BG_Set>().positionChanged += PositionGoingUp;
        gameObject.transform.GetChild(transform.childCount-1).GetComponent<BG_Set>().positionChanged += PositionGoingDown;
    }
    
    private void PositionGoingUp(GameObject obj, bool state)
    {
        if (state)
        {
            var lastSiblingPos = gameObject.transform.GetChild(transform.childCount-1).transform.position;
            obj.transform.position = new Vector3(lastSiblingPos.x, lastSiblingPos.y+_offset, lastSiblingPos.z);
            obj.transform.SetAsLastSibling();
            obj.SetActive(false);
            ResetSubscription();
            obj.SetActive(true);
        }
    }

    private void PositionGoingDown(GameObject obj, bool state)
    {
        if (state)
        {
            var firstSiblingPos = gameObject.transform.GetChild(0).transform.position;
            obj.transform.position = new Vector3(firstSiblingPos.x, firstSiblingPos.y-_offset, firstSiblingPos.z);
            obj.transform.SetAsFirstSibling();
            obj.SetActive(false);
            ResetSubscription();
            obj.SetActive(true);
        }
    }

    public void partcleInstance(Vector3 pos)
    {
        var particles = Instantiate(atmosphereParticle);
        particles.transform.position = pos;
        _partcileSystems.Add(particles.gameObject);
    }

    private void OnDestroy()
    {
        foreach (var gd in _godRays)
        {
            if (_godRays != null)
            {
                Destroy(gd);
            };
        }
        
        foreach (var particles in _partcileSystems)
        {
            if (_godRays != null)
            {
                Destroy(particles);
            };
        }
    }
}